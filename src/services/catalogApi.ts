import { adminApi } from './api';

const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const apiUrls = () => {
  const urls = [configuredApiUrl];
  if (/^https?:\/\/localhost:3001$/i.test(configuredApiUrl)) urls.push('http://localhost:3002');
  return [...new Set(urls)];
};

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  let lastError = 'Request failed';

  for (const url of apiUrls()) {
    try {
      const response = await fetch(`${url}${path}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        lastError = data.message || lastError;
        continue;
      }
      return data as T;
    } catch (error) {
      lastError = error instanceof Error ? error.message : lastError;
    }
  }

  throw new Error(lastError);
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  image: string;
  images: string[];
  description: string;
  colors: string[];
  sizes: string[];
  stock: number;
  status: 'active' | 'hidden';
  createdAt: string;
  updatedAt: string | null;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: 'active' | 'inactive';
  image?: string;
  totalProducts?: number;
  createdAt: string;
  updatedAt?: string | null;
};

export type ProductPage = {
  items: Product[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
  nextPage: number | null;
};

export type ProductFilters = {
  q?: string;
  category?: string;
  color?: string;
  size?: string;
  sort?: string;
  page?: number;
  limit?: number;
};

const productParams = (filters: ProductFilters) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '') params.set(key, String(value));
  });
  return params.toString();
};

export const catalogApi = {
  categories: () => request<Category[]>('/api/categories'),
  products: (filters: ProductFilters = {}) => {
    const query = productParams(filters);
    return request<ProductPage>(`/api/products${query ? `?${query}` : ''}`);
  },
  product: (slug: string) => request<Product>(`/api/products/${slug}`),
};

export const adminCatalogApi = {
  products: (token: string) => request<Product[]>('/api/admin/products', {
    headers: { Authorization: `Bearer ${token}` },
  }),
  createProduct: (token: string, payload: Partial<Product>) => request<Product>('/api/admin/products', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  }),
  updateProduct: (token: string, productId: string | number, payload: Partial<Product>) => request<Product>(`/api/admin/products/${productId}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  }),
  hideProduct: (token: string, productId: string | number) => request<Product>(`/api/admin/products/${productId}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status: 'hidden' }),
  }),
  deleteProduct: (token: string, productId: string | number) => request<{ message: string; id: number }>(`/api/admin/products/${productId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  }),
  categories: (token: string) => request<Category[]>('/api/admin/categories', {
    headers: { Authorization: `Bearer ${token}` },
  }),
  createCategory: (token: string, payload: Partial<Category>) => request<Category>('/api/admin/categories', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  }),
};

export { adminApi };
