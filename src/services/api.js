const BASE_URL = 'https://fakestoreapi.com';

// Simple in-memory cache
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now()
  });
};

const apiRequest = async (endpoint) => {
  const cacheKey = endpoint;
  const cachedData = getCachedData(cacheKey);
  
  if (cachedData) {
    return cachedData;
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    setCachedData(cacheKey, data);
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

export const getAllProducts = () => apiRequest('/products');

export const getProductById = (id) => apiRequest(`/products/${id}`);

export const getCategories = () => apiRequest('/products/categories');

export const getProductsByCategory = (category) => 
  apiRequest(`/products/category/${category}`);
