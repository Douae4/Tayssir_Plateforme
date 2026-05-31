export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Resolve avatar/storage URLs from API (absolute, relative, or storage path).
 */
export function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  if (trimmed.startsWith('/storage/')) return `${API_BASE}${trimmed}`;
  if (trimmed.startsWith('storage/')) return `${API_BASE}/${trimmed}`;
  return `${API_BASE}/storage/${trimmed.replace(/^\/+/, '')}`;
}

export function normalizeUser(user) {
  if (!user) return user;
  return {
    ...user,
    avatar: resolveMediaUrl(user.avatar),
  };
}
