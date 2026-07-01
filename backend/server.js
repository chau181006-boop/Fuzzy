import { createServer } from 'node:http';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pbkdf2Sync, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3001);
const usersPath = path.join(__dirname, 'data', 'users.json');
const productsPath = path.join(__dirname, 'data', 'products.json');
const categoriesPath = path.join(__dirname, 'data', 'categories.json');
const ordersPath = path.join(__dirname, 'data', 'orders.json');
const reviewsPath = path.join(__dirname, 'data', 'reviews.json');
const sessions = new Map();

const loadJson = (filePath, fallback = []) => {
  if (!existsSync(filePath)) return fallback;
  return JSON.parse(readFileSync(filePath, 'utf-8'));
};

const saveJson = (filePath, data) => {
  writeFileSync(filePath, JSON.stringify(data, null, 2));
};

const loadUsers = () => loadJson(usersPath);
const loadProducts = () => loadJson(productsPath);
const loadCategories = () => loadJson(categoriesPath);
const loadOrders = () => loadJson(ordersPath);
const loadReviews = () => loadJson(reviewsPath);
const saveUsers = (users) => saveJson(usersPath, users);
const saveProducts = (products) => saveJson(productsPath, products);
const saveCategories = (categories) => saveJson(categoriesPath, categories);
const saveOrders = (orders) => saveJson(ordersPath, orders);
const saveReviews = (reviews) => saveJson(reviewsPath, reviews);

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone || '',
  role: user.role || 'customer',
  status: user.status || 'active',
  reviewStatus: user.reviewStatus || 'approved',
  lastLoginAt: user.lastLoginAt || null,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt || null,
});

const slugify = (value) => String(value || '')
  .trim()
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

const normalizeProduct = (product) => {
  const image = product.image || product.images?.[0] || '/assets/images/product/1.png';
  return {
    ...product,
    slug: product.slug || slugify(product.name),
    category: product.category || 'Furniture',
    images: Array.isArray(product.images) && product.images.length ? product.images : [image],
    image,
    colors: Array.isArray(product.colors) && product.colors.length ? product.colors : ['#122636', '#9BA3AA'],
    sizes: Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['S', 'M', 'L'],
    stock: Number.isFinite(Number(product.stock)) ? Number(product.stock) : 20,
    status: product.status || 'active',
    createdAt: product.createdAt || new Date().toISOString(),
    updatedAt: product.updatedAt || null,
  };
};

const listActiveProducts = () => loadProducts().map(normalizeProduct).filter((product) => product.status !== 'hidden');

const nextNumericId = (items) => items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;

const hashPassword = (password, salt = randomBytes(16).toString('hex')) => ({
  salt,
  hash: pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex'),
});

const verifyPassword = (password, user) => {
  const candidate = hashPassword(password, user.salt).hash;
  return timingSafeEqual(Buffer.from(candidate, 'hex'), Buffer.from(user.passwordHash, 'hex'));
};

const passwordForStorage = (password) => password;

const createSession = (userId) => {
  const token = randomBytes(32).toString('hex');
  sessions.set(token, userId);
  return token;
};

const appendReview = ({ type, user, snapshot }) => {
  const reviews = loadReviews();
  const review = {
    id: randomUUID(),
    type,
    status: 'pending',
    userId: user?.id || null,
    snapshot,
    adminNote: '',
    reviewedBy: null,
    reviewedAt: null,
    createdAt: new Date().toISOString(),
  };
  reviews.unshift(review);
  saveReviews(reviews);
  return review;
};

const ensureDefaultAdmin = () => {
  const users = loadUsers();
  const existingAdmin = users.find((user) => user.role === 'admin');
  if (existingAdmin) {
    if (!existingAdmin.password && existingAdmin.email === 'admin@gmail.com' && verifyPassword('admin123', existingAdmin)) {
      saveUsers(users.map((user) => (
        user.id === existingAdmin.id ? { ...user, password: passwordForStorage('admin123') } : user
      )));
    }
    return;
  }

  const passwordData = hashPassword('admin123');
  users.push({
    id: randomUUID(),
    name: 'Fuzzy Admin',
    email: 'admin@gmail.com',
    phone: '',
    role: 'admin',
    status: 'active',
    reviewStatus: 'approved',
    password: passwordForStorage('admin123'),
    salt: passwordData.salt,
    passwordHash: passwordData.hash,
    lastLoginAt: null,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  });
  saveUsers(users);
};

const getAuthUser = (req) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const userId = sessions.get(token);
  if (!userId) return { token, user: null };
  return { token, user: loadUsers().find((user) => user.id === userId) || null };
};

const getAdminUser = (req) => {
  const { user } = getAuthUser(req);
  if (!user || user.role !== 'admin') return null;
  return user;
};

const send = (res, status, data) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data, null, 2));
};

const readBody = (req) => new Promise((resolve) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    try { resolve(body ? JSON.parse(body) : {}); }
    catch { resolve({ raw: body }); }
  });
});

const server = createServer(async (req, res) => {
  if (!req.url) return send(res, 400, { message: 'Bad request' });
  if (req.method === 'OPTIONS') return send(res, 204, {});

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  if (req.method === 'GET' && pathname === '/api/health') {
    const products = loadProducts();
    return send(res, 200, { status: 'ok', app: 'Fuzzy Backend', totalProducts: products.length });
  }

  if (req.method === 'GET' && pathname === '/api/products') {
    const products = listActiveProducts();
    const q = (url.searchParams.get('q') || '').toLowerCase();
    const category = (url.searchParams.get('category') || '').toLowerCase();
    const color = (url.searchParams.get('color') || '').toLowerCase();
    const size = (url.searchParams.get('size') || '').toLowerCase();
    const sort = url.searchParams.get('sort') || 'featured';
    const page = Number(url.searchParams.get('page') || 0);
    const limit = Number(url.searchParams.get('limit') || 0);
    let result = products;
    if (q) result = result.filter((p) => [p.name, p.subtitle, p.description].join(' ').toLowerCase().includes(q));
    if (category) result = result.filter((p) => p.category.toLowerCase() === category);
    if (color) result = result.filter((p) => p.colors.some((item) => item.toLowerCase() === color));
    if (size) result = result.filter((p) => p.sizes.some((item) => item.toLowerCase() === size));
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'rating-desc') result = [...result].sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') result = [...result].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

    if (page && limit) {
      const start = (page - 1) * limit;
      const items = result.slice(start, start + limit);
      return send(res, 200, {
        items,
        page,
        limit,
        total: result.length,
        hasMore: start + limit < result.length,
        nextPage: start + limit < result.length ? page + 1 : null,
      });
    }

    return send(res, 200, result);
  }

  const productMatch = pathname.match(/^\/api\/(?:product|products)\/([a-z0-9-]+)$/);
  if (req.method === 'GET' && productMatch) {
    const products = listActiveProducts();
    const product = products.find((p) => p.slug === productMatch[1] || String(p.id) === productMatch[1]);
    return product ? send(res, 200, product) : send(res, 404, { message: 'Product not found' });
  }

  if (req.method === 'GET' && pathname === '/api/categories') {
    const products = listActiveProducts();
    const categories = loadCategories().map((category) => ({
      ...category,
      totalProducts: products.filter((product) => product.category.toLowerCase() === category.name.toLowerCase()).length,
    }));
    return send(res, 200, categories);
  }

  if (req.method === 'POST' && pathname === '/api/cart') {
    const body = await readBody(req);
    return send(res, 201, { message: 'Cart received', cart: body });
  }

  if (req.method === 'POST' && pathname === '/api/auth/register') {
    const body = await readBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const phone = String(body.phone || '').trim();

    if (!name || !email || !password) {
      return send(res, 400, { message: 'Name, email and password are required' });
    }
    if (password.length < 6) {
      return send(res, 400, { message: 'Password must be at least 6 characters' });
    }

    const users = loadUsers();
    if (users.some((user) => user.email === email)) {
      return send(res, 409, { message: 'Email already exists' });
    }

    const passwordData = hashPassword(password);
    const user = {
      id: randomUUID(),
      name,
      email,
      phone,
      role: 'customer',
      status: 'pending',
      reviewStatus: 'pending',
      password: passwordForStorage(password),
      salt: passwordData.salt,
      passwordHash: passwordData.hash,
      lastLoginAt: null,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };
    users.push(user);
    saveUsers(users);
    appendReview({ type: 'USER_REGISTERED', user, snapshot: publicUser(user) });

    return send(res, 201, { token: createSession(user.id), user: publicUser(user) });
  }

  if (req.method === 'POST' && pathname === '/api/auth/login') {
    const body = await readBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const user = loadUsers().find((item) => item.email === email);

    if (!user || !verifyPassword(password, user)) {
      return send(res, 401, { message: 'Invalid email or password' });
    }

    const users = loadUsers();
    const now = new Date().toISOString();
    const nextUsers = users.map((item) => (
      item.id === user.id ? { ...item, lastLoginAt: now } : item
    ));
    const loggedInUser = nextUsers.find((item) => item.id === user.id);
    saveUsers(nextUsers);
    if (loggedInUser.role !== 'admin') {
      appendReview({
        type: 'USER_LOGIN',
        user: loggedInUser,
        snapshot: {
          user: publicUser(loggedInUser),
          loginAt: now,
        },
      });
    }

    return send(res, 200, { token: createSession(user.id), user: publicUser(loggedInUser) });
  }

  if (req.method === 'POST' && pathname === '/api/auth/logout') {
    const { token } = getAuthUser(req);
    if (token) sessions.delete(token);
    return send(res, 200, { message: 'Logged out' });
  }

  if (req.method === 'GET' && pathname === '/api/profile') {
    const { user } = getAuthUser(req);
    if (!user) return send(res, 401, { message: 'Unauthorized' });
    return send(res, 200, { user: publicUser(user) });
  }

  if (req.method === 'PUT' && pathname === '/api/profile') {
    const authUser = getAuthUser(req).user;
    if (!authUser) return send(res, 401, { message: 'Unauthorized' });

    const body = await readBody(req);
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    if (!name) return send(res, 400, { message: 'Name is required' });

    const users = loadUsers();
    const beforeUser = users.find((user) => user.id === authUser.id);
    const nextUsers = users.map((user) => (
      user.id === authUser.id ? { ...user, name, phone, reviewStatus: 'pending', updatedAt: new Date().toISOString() } : user
    ));
    const updatedUser = nextUsers.find((user) => user.id === authUser.id);
    saveUsers(nextUsers);
    appendReview({
      type: 'PROFILE_UPDATED',
      user: updatedUser,
      snapshot: {
        before: publicUser(beforeUser),
        after: publicUser(updatedUser),
      },
    });

    return send(res, 200, { user: publicUser(updatedUser) });
  }

  if (req.method === 'POST' && pathname === '/api/orders') {
    const { user } = getAuthUser(req);
    if (!user) return send(res, 401, { message: 'Unauthorized' });

    const body = await readBody(req);
    const items = Array.isArray(body.items) ? body.items : [];
    const total = Number(body.total || 0);
    if (!items.length) return send(res, 400, { message: 'Order items are required' });

    const orders = loadOrders();
    const now = new Date().toISOString();
    const order = {
      id: randomUUID(),
      userId: user.id,
      items,
      total,
      status: 'pending',
      adminReviewStatus: 'pending',
      createdAt: now,
      updatedAt: now,
    };
    orders.unshift(order);
    saveOrders(orders);
    appendReview({ type: 'ORDER_SUBMITTED', user, snapshot: { user: publicUser(user), order } });

    return send(res, 201, { order });
  }

  if (req.method === 'GET' && pathname === '/api/orders') {
    const { user } = getAuthUser(req);
    if (!user) return send(res, 401, { message: 'Unauthorized' });
    const orders = loadOrders().filter((order) => order.userId === user.id);
    return send(res, 200, orders);
  }

  if (req.method === 'GET' && pathname === '/api/admin/users') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    return send(res, 200, loadUsers().map(publicUser));
  }

  const adminUserMatch = pathname.match(/^\/api\/admin\/users\/([a-z0-9-]+)$/);
  if (adminUserMatch && ['PATCH', 'DELETE'].includes(req.method)) {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });

    const users = loadUsers();
    const targetUserId = adminUserMatch[1];
    const targetUser = users.find((item) => item.id === targetUserId);
    if (!targetUser) return send(res, 404, { message: 'User not found' });

    if (targetUser.role === 'admin') {
      return send(res, 403, { message: 'Cannot modify or delete admin accounts' });
    }

    if (req.method === 'DELETE') {
      const nextUsers = users.filter((item) => item.id !== targetUserId);
      saveUsers(nextUsers);

      // Clean up sessions
      for (const [token, userId] of sessions.entries()) {
        if (userId === targetUserId) {
          sessions.delete(token);
        }
      }

      appendReview({
        type: 'USER_DELETED_BY_ADMIN',
        user: null,
        snapshot: {
          adminId: admin.id,
          deletedUser: publicUser(targetUser),
        },
      });

      return send(res, 200, { message: 'User deleted successfully', id: targetUserId });
    }

    // PATCH
    const body = await readBody(req);
    const status = body.status;
    const reviewStatus = body.reviewStatus;

    const nextUsers = users.map((item) => {
      if (item.id === targetUserId) {
        const updated = { ...item };
        if (status !== undefined) updated.status = status;
        if (reviewStatus !== undefined) {
          updated.reviewStatus = reviewStatus;
          if (reviewStatus === 'approved') {
            updated.status = 'active';
          } else if (reviewStatus === 'rejected') {
            updated.status = 'pending';
          }
        }
        updated.updatedAt = new Date().toISOString();
        return updated;
      }
      return item;
    });

    saveUsers(nextUsers);
    const updatedUser = nextUsers.find((item) => item.id === targetUserId);

    appendReview({
      type: 'USER_MODIFIED_BY_ADMIN',
      user: updatedUser,
      snapshot: {
        adminId: admin.id,
        action: 'status_updated',
        user: publicUser(updatedUser),
      },
    });

    return send(res, 200, publicUser(updatedUser));
  }

  if (req.method === 'GET' && pathname === '/api/admin/products') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    return send(res, 200, loadProducts().map(normalizeProduct));
  }

  if (req.method === 'POST' && pathname === '/api/admin/products') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });

    const body = await readBody(req);
    const products = loadProducts().map(normalizeProduct);
    const name = String(body.name || '').trim();
    if (!name) return send(res, 400, { message: 'Product name is required' });

    const product = normalizeProduct({
      id: nextNumericId(products),
      slug: slugify(body.slug || name),
      name,
      category: String(body.category || 'Furniture').trim(),
      subtitle: String(body.subtitle || '').trim(),
      price: Number(body.price || 0),
      oldPrice: body.oldPrice === null || body.oldPrice === '' ? null : Number(body.oldPrice || 0),
      rating: Number(body.rating || 4.5),
      image: String(body.image || '/assets/images/product/1.png').trim(),
      images: Array.isArray(body.images) ? body.images : undefined,
      description: String(body.description || '').trim(),
      colors: Array.isArray(body.colors) ? body.colors : String(body.colors || '').split(',').map((item) => item.trim()).filter(Boolean),
      sizes: Array.isArray(body.sizes) ? body.sizes : String(body.sizes || '').split(',').map((item) => item.trim()).filter(Boolean),
      stock: Number(body.stock || 0),
      status: body.status || 'active',
      createdAt: new Date().toISOString(),
      updatedAt: null,
    });
    products.unshift(product);
    saveProducts(products);
    return send(res, 201, product);
  }

  const adminProductMatch = pathname.match(/^\/api\/admin\/products\/([a-z0-9-]+)$/);
  if (adminProductMatch && ['GET', 'PUT', 'DELETE'].includes(req.method)) {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });

    const products = loadProducts().map(normalizeProduct);
    const product = products.find((item) => item.slug === adminProductMatch[1] || String(item.id) === adminProductMatch[1]);
    if (!product) return send(res, 404, { message: 'Product not found' });

    if (req.method === 'GET') return send(res, 200, product);

    if (req.method === 'DELETE') {
      const nextProducts = products.filter((item) => item.id !== product.id);
      saveProducts(nextProducts);
      return send(res, 200, { message: 'Product deleted successfully', id: product.id });
    }

    const body = await readBody(req);
    const updated = normalizeProduct({
      ...product,
      ...body,
      id: product.id,
      slug: slugify(body.slug || product.slug || body.name || product.name),
      price: Number(body.price ?? product.price),
      oldPrice: body.oldPrice === null || body.oldPrice === '' ? null : Number(body.oldPrice ?? product.oldPrice ?? 0),
      rating: Number(body.rating ?? product.rating),
      stock: Number(body.stock ?? product.stock),
      colors: Array.isArray(body.colors) ? body.colors : String(body.colors ?? product.colors.join(',')).split(',').map((item) => item.trim()).filter(Boolean),
      sizes: Array.isArray(body.sizes) ? body.sizes : String(body.sizes ?? product.sizes.join(',')).split(',').map((item) => item.trim()).filter(Boolean),
      updatedAt: new Date().toISOString(),
    });
    saveProducts(products.map((item) => (item.id === product.id ? updated : item)));
    return send(res, 200, updated);
  }

  if (req.method === 'GET' && pathname === '/api/admin/categories') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    return send(res, 200, loadCategories());
  }

  if (req.method === 'POST' && pathname === '/api/admin/categories') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    const body = await readBody(req);
    const name = String(body.name || '').trim();
    if (!name) return send(res, 400, { message: 'Category name is required' });
    const categories = loadCategories();
    const category = {
      id: randomUUID(),
      name,
      slug: slugify(body.slug || name),
      description: String(body.description || '').trim(),
      status: body.status || 'active',
      image: body.image || '/assets/images/product/3.png',
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };
    categories.unshift(category);
    saveCategories(categories);
    return send(res, 201, category);
  }

  const adminCategoryMatch = pathname.match(/^\/api\/admin\/categories\/([a-z0-9-]+)$/);
  if (adminCategoryMatch && ['PUT', 'DELETE'].includes(req.method)) {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    const categories = loadCategories();
    const category = categories.find((item) => item.slug === adminCategoryMatch[1] || item.id === adminCategoryMatch[1]);
    if (!category) return send(res, 404, { message: 'Category not found' });

    if (req.method === 'DELETE') {
      saveCategories(categories.map((item) => (
        item.id === category.id ? { ...item, status: 'inactive', updatedAt: new Date().toISOString() } : item
      )));
      return send(res, 200, { ...category, status: 'inactive' });
    }

    const body = await readBody(req);
    const updated = {
      ...category,
      ...body,
      slug: slugify(body.slug || body.name || category.slug),
      updatedAt: new Date().toISOString(),
    };
    saveCategories(categories.map((item) => (item.id === category.id ? updated : item)));
    return send(res, 200, updated);
  }

  if (req.method === 'GET' && pathname === '/api/admin/orders') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    return send(res, 200, loadOrders());
  }

  if (req.method === 'GET' && pathname === '/api/admin/reviews') {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });
    return send(res, 200, loadReviews());
  }

  const reviewMatch = pathname.match(/^\/api\/admin\/reviews\/([a-z0-9-]+)$/);
  if (req.method === 'PATCH' && reviewMatch) {
    const admin = getAdminUser(req);
    if (!admin) return send(res, 403, { message: 'Admin only' });

    const body = await readBody(req);
    const status = String(body.status || '').trim();
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return send(res, 400, { message: 'Invalid review status' });
    }

    const reviews = loadReviews();
    const review = reviews.find((item) => item.id === reviewMatch[1]);
    if (!review) return send(res, 404, { message: 'Review not found' });

    const now = new Date().toISOString();
    const nextReviews = reviews.map((item) => (
      item.id === review.id
        ? {
          ...item,
          status,
          adminNote: String(body.adminNote || ''),
          reviewedBy: admin.id,
          reviewedAt: now,
        }
        : item
    ));
    saveReviews(nextReviews);

    if (review.userId && ['USER_REGISTERED', 'PROFILE_UPDATED'].includes(review.type)) {
      const users = loadUsers();
      saveUsers(users.map((user) => (
        user.id === review.userId
          ? { ...user, status: status === 'approved' ? 'active' : user.status, reviewStatus: status }
          : user
      )));
    }

    if (review.type === 'ORDER_SUBMITTED' && review.snapshot?.order?.id) {
      const orders = loadOrders();
      saveOrders(orders.map((order) => (
        order.id === review.snapshot.order.id
          ? { ...order, adminReviewStatus: status, status, updatedAt: now }
          : order
      )));
    }

    return send(res, 200, nextReviews.find((item) => item.id === review.id));
  }

  return send(res, 404, {
    message: 'Route not found',
    availableRoutes: [
      '/api/health',
      '/api/products',
      '/api/product/:slug',
      '/api/categories',
      '/api/auth/register',
      '/api/auth/login',
      '/api/profile',
      '/api/orders',
      '/api/admin/users',
      '/api/admin/products',
      '/api/admin/categories',
      '/api/admin/orders',
      '/api/admin/reviews',
    ],
  });
});

ensureDefaultAdmin();

server.listen(PORT, () => {
  console.log(`Fuzzy backend is running at http://localhost:${PORT}`);
});
