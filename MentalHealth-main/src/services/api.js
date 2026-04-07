// API service for making HTTP requests
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function for handling responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

// API methods
const api = {
  // Auth endpoints
  auth: {
    login: async (credentials) => {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      return handleResponse(response);
    },
    
    register: async (userData) => {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return handleResponse(response);
    },
    
    logout: async () => {
      const response = await fetch(`${API_BASE_URL}/auth/logout`);
      return handleResponse(response);
    }
  },

  // Resources endpoints
  resources: {
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/resources`);
      return handleResponse(response);
    },
    
    getById: async (id) => {
      const response = await fetch(`${API_BASE_URL}/resources/${id}`);
      return handleResponse(response);
    },
    
    create: async (resourceData) => {
      const response = await fetch(`${API_BASE_URL}/resources`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resourceData)
      });
      return handleResponse(response);
    },
    
    update: async (id, resourceData) => {
      const response = await fetch(`${API_BASE_URL}/resources/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resourceData)
      });
      return handleResponse(response);
    },
    
    delete: async (id) => {
      const response = await fetch(`${API_BASE_URL}/resources/${id}`, {
        method: 'DELETE'
      });
      return handleResponse(response);
    }
  },

  // Sessions endpoints
  sessions: {
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/sessions`);
      return handleResponse(response);
    },
    
    book: async (sessionData) => {
      const response = await fetch(`${API_BASE_URL}/sessions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionData)
      });
      return handleResponse(response);
    },
    
    updateStatus: async (id, status) => {
      const response = await fetch(`${API_BASE_URL}/sessions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      return handleResponse(response);
    }
  },

  // Forum endpoints
  forum: {
    getPosts: async () => {
      const response = await fetch(`${API_BASE_URL}/forum/posts`);
      return handleResponse(response);
    },
    
    createPost: async (postData) => {
      const response = await fetch(`${API_BASE_URL}/forum/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      });
      return handleResponse(response);
    },
    
    getComments: async (postId) => {
      const response = await fetch(`${API_BASE_URL}/forum/posts/${postId}/comments`);
      return handleResponse(response);
    }
  }
};

export default api;