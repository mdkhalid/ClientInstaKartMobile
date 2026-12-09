import { useStoreStore } from './store';

describe('Store Store', () => {
  test('initial state has no current store', () => {
    const { currentStore, availableStores, loading, notServiceable } = useStoreStore.getState();
    expect(currentStore).toBeNull();
    expect(availableStores).toEqual([]);
    expect(loading).toBe(false);
    expect(notServiceable).toBe(false);
  });

  test('detectStore is a function', () => {
    const { detectStore } = useStoreStore.getState();
    expect(typeof detectStore).toBe('function');
  });

  test('setStore is a function', () => {
    const { setStore } = useStoreStore.getState();
    expect(typeof setStore).toBe('function');
  });

  test('clearStore is a function', () => {
    const { clearStore } = useStoreStore.getState();
    expect(typeof clearStore).toBe('function');
  });
});