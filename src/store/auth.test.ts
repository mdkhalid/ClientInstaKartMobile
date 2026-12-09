import { useAuthStore } from './auth';

describe('Auth Store', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  test('initial state has no user or token', () => {
    const { user, token } = useAuthStore.getState();
    expect(user).toBeNull();
    expect(token).toBeNull();
  });

  test('login is a function', () => {
    const { login } = useAuthStore.getState();
    expect(typeof login).toBe('function');
  });

  test('logout is a function', () => {
    const { logout } = useAuthStore.getState();
    expect(typeof logout).toBe('function');
  });

  test('hydrate is a function', () => {
    const { hydrate } = useAuthStore.getState();
    expect(typeof hydrate).toBe('function');
  });

  test('setUser is a function', () => {
    const { setUser } = useAuthStore.getState();
    expect(typeof setUser).toBe('function');
  });
});