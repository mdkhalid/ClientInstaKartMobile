export default {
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