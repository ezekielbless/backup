const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

// Products API
export const productAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return response.json();
  },

  create: async (data) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};

// Users API
export const userAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/users`);
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    return response.json();
  },

  create: async (data) => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};

// Inquiries API
export const inquiryAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/inquiries`);
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`);
    return response.json();
  },

  create: async (data) => {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};

// Custom Orders API
export const customOrderAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/custom-orders`);
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/custom-orders/${id}`);
    return response.json();
  },

  create: async (data) => {
    const response = await fetch(`${API_BASE_URL}/custom-orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  updateStatus: async (id, statusData) => {
    const response = await fetch(`${API_BASE_URL}/custom-orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(statusData),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/custom-orders/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  }
};

// Gallery Images API
export const galleryAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/gallery`);
    return response.json();
  },

  getByCategory: async (category) => {
    const response = await fetch(`${API_BASE_URL}/gallery/category/${category}`);
    return response.json();
  },

  getAdminAll: async () => {
    const response = await fetch(`${API_BASE_URL}/gallery/admin/all`);
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}`);
    return response.json();
  },

  create: async (data) => {
    const response = await fetch(`${API_BASE_URL}/gallery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  update: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  toggleActive: async (id) => {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}/toggle`, {
      method: 'PATCH',
    });
    return response.json();
  }
};

// Health Check
export const healthCheck = async () => {
  const response = await fetch(`${API_BASE_URL}/health`);
  return response.json();
};
