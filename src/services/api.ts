export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  status: 'pending' | 'active' | 'blocked';
  reviewStatus: 'pending' | 'approved' | 'rejected';
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string | null;
};

type AuthResponse = {
  token: string;
  user: AuthUser;
};

type ProfileResponse = {
  user: AuthUser;
};

export type AdminReview = {
  id: string;
  type: string;
  status: 'pending' | 'approved' | 'rejected';
  userId: string | null;
  snapshot: unknown;
  adminNote: string;
  reviewedBy: string | null;
  reviewedAt: string | null;
  createdAt: string;
};

const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
let resolvedAuthApiUrl: string | null = null;

const candidateApiUrls = () => {
  const urls = [configuredApiUrl];
  if (/^https?:\/\/localhost:3001$/i.test(configuredApiUrl)) {
    urls.push('http://localhost:3002');
  }
  return [...new Set(urls)];
};

const resolveApiUrl = async (path: string) => {
  if (!path.startsWith('/api/auth') && !path.startsWith('/api/profile')) {
    return configuredApiUrl;
  }
  if (resolvedAuthApiUrl) return resolvedAuthApiUrl;

  for (const url of candidateApiUrls()) {
    try {
      const response = await fetch(`${url}/api/profile`);
      if (response.status === 401) {
        resolvedAuthApiUrl = url;
        return url;
      }
    } catch {
      continue;
    }
  }

  return configuredApiUrl;
};

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const apiUrl = await resolveApiUrl(path);
  const response = await fetch(`${apiUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data as T;
};

export const authApi = {
  register: (payload: { name: string; email: string; password: string; phone?: string }) => (
    request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  ),
  login: (payload: { email: string; password: string }) => (
    request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  ),
  logout: (token: string) => (
    request<{ message: string }>('/api/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    })
  ),
  profile: (token: string) => (
    request<ProfileResponse>('/api/profile', {
      headers: { Authorization: `Bearer ${token}` },
    })
  ),
  updateProfile: (token: string, payload: { name: string; phone: string }) => (
    request<ProfileResponse>('/api/profile', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    })
  ),
};

export const adminApi = {
  reviews: (token: string) => (
    request<AdminReview[]>('/api/admin/reviews', {
      headers: { Authorization: `Bearer ${token}` },
    })
  ),
  updateReview: (token: string, reviewId: string, payload: { status: 'pending' | 'approved' | 'rejected'; adminNote?: string }) => (
    request<AdminReview>(`/api/admin/reviews/${reviewId}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    })
  ),
  users: (token: string) => (
    request<AuthUser[]>('/api/admin/users', {
      headers: { Authorization: `Bearer ${token}` },
    })
  ),
  updateUser: (token: string, userId: string, payload: { status?: 'pending' | 'active' | 'blocked'; reviewStatus?: 'pending' | 'approved' | 'rejected' }) => (
    request<AuthUser>(`/api/admin/users/${userId}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    })
  ),
  deleteUser: (token: string, userId: string) => (
    request<{ message: string; id: string }>(`/api/admin/users/${userId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
  ),
};
