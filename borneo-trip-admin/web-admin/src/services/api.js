const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fileURL = (path) => {
  if (!path) return '';
  if (String(path).startsWith('http')) return path;
  return `${API_URL.replace('/api', '')}/${String(path).replace(/^\/+/, '')}`;
};

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('admin_token');
  const isForm = options.body instanceof FormData;
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(isForm ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request gagal');
  return data;
}

export const api = {
  login: (payload) => request('/auth/admin/login', { method: 'POST', body: JSON.stringify(payload) }),
  profile: () => request('/auth/admin/profile'),
  dashboard: () => request('/admin/dashboard'),
  categories: () => request('/categories'),
  regions: () => request('/regions'),
  createRegion: (payload) => request('/regions', { method: 'POST', body: JSON.stringify(payload) }),
  updateRegion: (id, payload) => request(`/regions/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteRegion: (id) => request(`/regions/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  createCategory: (payload) => request('/categories', { method: 'POST', body: JSON.stringify(payload) }),
  updateCategory: (id, payload) => request(`/categories/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCategory: (id) => request(`/categories/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  destinations: () => request('/destinations/admin/list'),
  destinationDetail: (id) => request(`/destinations/${encodeURIComponent(id)}`),
  createDestination: (form) => request('/destinations/admin', { method: 'POST', body: form }),
  updateDestination: (id, form) => request(`/destinations/admin/${encodeURIComponent(id)}`, { method: 'PUT', body: form }),
  deleteDestination: (id) => request(`/destinations/admin/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  deleteDestinationImage: (imageId) => request(`/destinations/admin/images/${imageId}`, { method: 'DELETE' }),
  events: () => request('/events?admin=true'),
  createEvent: (form) => request('/events/admin', { method: 'POST', body: form }),
  updateEvent: (id, form) => request(`/events/admin/${id}`, { method: 'PUT', body: form }),
  deleteEvent: (id) => request(`/events/admin/${id}`, { method: 'DELETE' }),
  bookings: () => request('/bookings/admin/list'),
  updateBookingStatus: (id, status) => request(`/bookings/admin/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  reviews: () => request('/reviews/admin/list'),
  updateReviewStatus: (id, status) => request(`/reviews/admin/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteReview: (id) => request(`/reviews/admin/${id}`, { method: 'DELETE' }),
  contacts: () => request('/contacts/admin/list'),
  updateContactStatus: (id, status) => request(`/contacts/admin/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteContact: (id) => request(`/contacts/admin/${id}`, { method: 'DELETE' }),
  settings: () => request('/settings'),
  updateSettings: (form) => request('/settings/admin', { method: 'PUT', body: form })
};
