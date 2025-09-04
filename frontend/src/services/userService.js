import api from './api';

// User service functions
export const userService = {
  // Get all users with optional query parameters
  getAllUsers: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/users?${queryString}`);
  },

  // Get user by ID
  getUserById: (id) => {
    return api.get(`/users/${id}`);
  },

  // Create new user
  createUser: (userData) => {
    return api.post('/users', userData);
  },

  // Update user
  updateUser: (id, userData) => {
    return api.put(`/users/${id}`, userData);
  },

  // Delete user
  deleteUser: (id) => {
    return api.delete(`/users/${id}`);
  },

  // Get user statistics
  getUserStats: () => {
    return api.get('/users/stats');
  },

  // Health check
  healthCheck: () => {
    return api.get('/health');
  }
};

// Export individual functions for easier importing
export const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserStats,
  healthCheck
} = userService;

export default userService;
