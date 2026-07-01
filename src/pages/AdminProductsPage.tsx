import { type FormEvent, useEffect, useState } from 'react';

import { adminCatalogApi, type Category, type Product } from '../services/catalogApi';
import { useAuthStore } from '../store/authStore';
import { initializeFuzzyPage } from '../utils/initializeFuzzyPage';
import { navigateTo } from '../utils/navigation';

const emptyProduct = {
  name: '',
  category: 'Furniture',
  subtitle: '',
  price: 0,
  oldPrice: null,
  rating: 4.5,
  image: '/assets/images/product/1.png',
  description: '',
  colors: ['#122636'],
  sizes: ['M'],
  stock: 10,
  status: 'active' as const,
};

const csv = (value: string[]) => value.join(', ');
const list = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);

export default function AdminProductsPage() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Partial<Product>>(emptyProduct);
  const [message, setMessage] = useState('');

  useEffect(() => {
    document.title = 'Admin Products | Fuzzy';
    document.body.className = '';
    return initializeFuzzyPage();
  }, [products]);

  const loadData = async () => {
    if (!token) return;
    const [nextProducts, nextCategories] = await Promise.all([
      adminCatalogApi.products(token),
      adminCatalogApi.categories(token),
    ]);
    setProducts(nextProducts);
    setCategories(nextCategories);
  };

  useEffect(() => {
    if (!token || user?.role !== 'admin') {
      navigateTo('/login.html');
      return;
    }
    loadData();
  }, [token, user]);

  const editProduct = (product: Product) => {
    setEditingId(product.id);
    setForm(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!token) return;
    const payload = {
      ...form,
      price: Number(form.price || 0),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      stock: Number(form.stock || 0),
      colors: Array.isArray(form.colors) ? form.colors : list(String(form.colors || '')),
      sizes: Array.isArray(form.sizes) ? form.sizes : list(String(form.sizes || '')),
      images: form.image ? [form.image] : form.images,
    };

    if (editingId) await adminCatalogApi.updateProduct(token, editingId, payload);
    else await adminCatalogApi.createProduct(token, payload);

    setForm(emptyProduct);
    setEditingId(null);
    setMessage('Product saved');
    await loadData();
  };

  const hideProduct = async (product: Product) => {
    if (!token) return;
    try {
      await adminCatalogApi.hideProduct(token, product.id);
      setMessage(`Product "${product.name}" hidden successfully.`);
      await loadData();
    } catch (err: unknown) {
      setMessage(err instanceof Error ? err.message : 'Cannot hide product');
    }
  };

  const deleteProduct = async (product: Product) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${product.name}"? This action cannot be undone.`)) {
      return;
    }
    if (!token) return;
    try {
      await adminCatalogApi.deleteProduct(token, product.id);
      setMessage(`Product "${product.name}" deleted successfully.`);
      await loadData();
    } catch (err: unknown) {
      setMessage(err instanceof Error ? err.message : 'Cannot delete product');
    }
  };

  const deleteOutOfStockProducts = async () => {
    const outOfStock = products.filter((p) => p.stock <= 0);
    if (outOfStock.length === 0) {
      window.alert('No out of stock products found.');
      return;
    }
    if (!window.confirm(`Are you sure you want to permanently delete all ${outOfStock.length} out of stock products?`)) {
      return;
    }
    if (!token) return;
    try {
      let deletedCount = 0;
      for (const product of outOfStock) {
        await adminCatalogApi.deleteProduct(token, product.id);
        deletedCount++;
      }
      setMessage(`Successfully deleted ${deletedCount} out of stock products.`);
      await loadData();
    } catch (err: unknown) {
      setMessage(err instanceof Error ? err.message : 'Error deleting out of stock products');
      await loadData();
    }
  };

  const createCategory = async () => {
    if (!token) return;
    const name = window.prompt('Category name');
    if (!name) return;
    await adminCatalogApi.createCategory(token, {
      name,
      description: `${name} products`,
      image: '/assets/images/product/3.png',
      status: 'active',
    });
    await loadData();
  };

  return (
    <>
      <header className="section-t-space">
        <div className="custom-container">
          <div className="header-panel">
            <a href="profile.html"><i className="iconsax back-btn" data-icon="arrow-left"></i></a>
            <h3>Admin Products</h3>
            <button className="admin-icon-btn" onClick={createCategory} type="button">+</button>
          </div>
        </div>
      </header>

      <section>
        <div className="custom-container">
          <form className="admin-product-form" onSubmit={submitProduct}>
            <h3>{editingId ? 'Edit Product' : 'Add Product'}</h3>
            <input className="form-control" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Product name" required value={form.name || ''} />
            <input className="form-control" onChange={(event) => setForm({ ...form, subtitle: event.target.value })} placeholder="Subtitle" value={form.subtitle || ''} />
            <select className="form-control" onChange={(event) => setForm({ ...form, category: event.target.value })} value={form.category || 'Furniture'}>
              {[...new Set(['Furniture', ...categories.map((category) => category.name)])].map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            <div className="admin-form-grid">
              <div className="form-group text-start">
                <label className="form-label">Price ($)</label>
                <input className="form-control" min="0" onChange={(event) => setForm({ ...form, price: Number(event.target.value) })} placeholder="Price" type="number" value={form.price ?? 0} />
              </div>
              <div className="form-group text-start">
                <label className="form-label">Quantity (Stock)</label>
                <input className="form-control" min="0" onChange={(event) => setForm({ ...form, stock: Number(event.target.value) })} placeholder="Stock" type="number" value={form.stock ?? 0} />
              </div>
            </div>
            <input className="form-control" onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="/assets/images/product/1.png" value={form.image || ''} />
            <input className="form-control" onChange={(event) => setForm({ ...form, colors: list(event.target.value) })} placeholder="#122636, #9BA3AA" value={csv(form.colors || [])} />
            <input className="form-control" onChange={(event) => setForm({ ...form, sizes: list(event.target.value) })} placeholder="S, M, L" value={csv(form.sizes || [])} />
            <textarea className="form-control" onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Description" rows={3} value={form.description || ''}></textarea>
            <div className="footer-modal d-flex gap-3">
              <button className="btn gray-btn btn-inline mt-0 w-50" onClick={() => { setForm(emptyProduct); setEditingId(null); }} type="button">Clear</button>
              <button className="theme-btn btn btn-inline mt-0 w-50" type="submit">Save</button>
            </div>
            {message ? <p className="auth-message">{message}</p> : null}
          </form>
        </div>
      </section>

      <section className="section-b-space">
        <div className="custom-container">
          {products.some((p) => p.stock <= 0) && (
            <div className="mb-4 d-flex justify-content-end">
              <button 
                className="btn btn-inline mt-0 btn-delete-red py-2 px-4 w-auto" 
                onClick={deleteOutOfStockProducts}
                type="button"
                style={{ fontSize: '13px', borderRadius: '10px' }}
              >
                Clear Out of Stock ({products.filter((p) => p.stock <= 0).length})
              </button>
            </div>
          )}
          <div className="admin-product-list">
            {products.map((product) => (
              <div className="admin-product-row" key={product.id}>
                <img alt={product.name} decoding="async" loading="lazy" src={product.image} />
                <div>
                  <h4>{product.name}</h4>
                  <h5>
                    {product.category} · ${product.price} · 
                    <span style={{ color: product.stock <= 0 ? '#dc3545' : 'inherit', fontWeight: product.stock <= 0 ? '600' : 'normal' }}>
                      {product.stock <= 0 ? ' Out of Stock' : ` Stock ${product.stock}`}
                    </span>
                  </h5>
                  <span className={`review-status review-status-${product.status === 'active' ? 'approved' : 'rejected'}`}>{product.status}</span>
                </div>
                <div className="admin-row-actions" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                  <button className="btn gray-btn btn-inline mt-0" onClick={() => editProduct(product)} type="button">Edit</button>
                  <button className="btn btn-inline mt-0" onClick={() => hideProduct(product)} type="button" style={{ background: '#ffc107', color: '#122636', border: 'none' }}>Hide</button>
                  <button className="btn btn-inline mt-0 btn-delete-red" onClick={() => deleteProduct(product)} type="button">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
