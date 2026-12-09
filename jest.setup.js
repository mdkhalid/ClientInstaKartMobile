/**
 * Jest setup for ClientInstaKartMobile
 * 
 * Global setup that runs before each test suite.
 * Add any global mocks or configuration here.
 */

// Example: Mock expo-router navigation
global.router = {
  push: () => {},
  replace: () => {},
  back: () => {},
};

// Example: Mock SecureStore
const mockSecureStore = {};
global.SecureStore = {
  getItemAsync: async (key) => {
    return mockSecureStore[key] || null;
  },
  setItemAsync: async (key, value) => {
    mockSecureStore[key] = value;
  },
  deleteItemAsync: async (key) => {
    delete mockSecureStore[key];
  },
};

// Example: Mock expo-location
global.Location = {
  requestForegroundPermissionsAsync: async () => ({ status: 'granted' }),
  getCurrentPositionAsync: async () => ({
    coords: {
      latitude: 0,
      longitude: 0,
      accuracy: 0,
    }
  }),
  reverseGeocodeAsync: async () => [{ street: '', district: '', city: '' }],
  Accuracy: { Balanced: 1 },
};

// Example: Mock axios
const mockAxios = {
  post: async () => ({ data: { data: {} } }),
  get: async () => ({ data: { data: {} } }),
  put: async () => ({ data: { data: {} } }),
  delete: async () => ({ data: { data: {} } }),
};
global.axios = mockAxios;

// Suppress console.warn during tests (optional)
// jest.spyOn(console, 'warn').mockImplementation(() => {});

console.log('Jest setup complete');