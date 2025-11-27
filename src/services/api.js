import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Menu API
export const menuAPI = {
  // Get all menus with filters
  getAllMenus: (params) => api.get('/menu', { params }),
  
  // Get menu by ID
  getMenuById: (id) => api.get(`/menu/${id}`),
  
  // Create menu
  createMenu: (data) => api.post('/menu', data),
  
  // Update menu
  updateMenu: (id, data) => api.put(`/menu/${id}`, data),
  
  // Delete menu
  deleteMenu: (id) => api.delete(`/menu/${id}`),
  
  // Delete all menus
  deleteAllMenus: () => api.delete('/menu/all'),
  
  // Search menus
  searchMenus: (params) => api.get('/menu/search', { params }),
  
  // Group by category
  groupByCategory: (params) => api.get('/menu/group-by-category', { params }),
  
  // Auto-generate menu
  autoGenerateMenu: (data) => api.post('/menu/auto-generate', data),
  
  // Get auto-generate history
  getAutoGenerateHistory: () => api.get('/menu/auto-generate'),
  
  // Get auto-generate by ID
  getAutoGenerateById: (id) => api.get(`/menu/auto-generate/${id}`),
  
  // Delete auto-generate
  deleteAutoGenerate: (id) => api.delete(`/menu/auto-generate/${id}`),
  
  // Get recommendations
  getRecommendations: (data) => api.post('/menu/recommendations', data),
  
  // Get recommendations history
  getRecommendationsHistory: () => api.get('/menu/recommendations'),
  
  // Delete recommendation
  deleteRecommendation: (id) => api.delete(`/menu/recommendations/${id}`),
  
  // Calculate calories
  calculateCalories: (data) => api.post('/menu/calculate-calories', data),
  
  // Get calculate calories history
  getCalculateCaloriesHistory: () => api.get('/menu/calculate-calories'),
  
  // Get calculate calories by ID
  getCalculateCaloriesById: (id) => api.get(`/menu/calculate-calories/${id}`),
  
  // Delete calculate calories
  deleteCalculateCalories: (id) => api.delete(`/menu/calculate-calories/${id}`),
};

// Calorie Calculation API
export const calorieAPI = {
  // Get all calculations
  getAllCalculations: (params) => api.get('/calorie-calculations', { params }),
  
  // Get statistics
  getStatistics: () => api.get('/calorie-calculations/statistics'),
  
  // Get calculation by ID
  getCalculationById: (id) => api.get(`/calorie-calculations/${id}`),
  
  // Delete calculation
  deleteCalculation: (id) => api.delete(`/calorie-calculations/${id}`),
};

// Generated Menu API
export const generatedMenuAPI = {
  // Get all generated menus
  getAllGeneratedMenus: (params) => api.get('/generated-menus', { params }),
  
  // Get statistics
  getStatistics: () => api.get('/generated-menus/statistics'),
  
  // Get recent generations
  getRecentGenerations: () => api.get('/generated-menus/recent'),
  
  // Get generated menu by ID
  getGeneratedMenuById: (id) => api.get(`/generated-menus/${id}`),
  
  // Delete generated menu
  deleteGeneratedMenu: (id) => api.delete(`/generated-menus/${id}`),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
