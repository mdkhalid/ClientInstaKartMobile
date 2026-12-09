import { useLocationStore } from './location';

describe('Location Store', () => {
  test('requestLocation is a function', () => {
    const { requestLocation } = useLocationStore.getState();
    expect(typeof requestLocation).toBe('function');
  });

  test('initial state has no location', () => {
    const state = useLocationStore.getState();
    expect(state.lat).toBeNull();
    expect(state.lng).toBeNull();
    expect(state.address).toBeNull();
  });
});