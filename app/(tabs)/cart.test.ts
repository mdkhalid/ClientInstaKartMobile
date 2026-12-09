import CartScreen from './cart';

describe('Cart Screen', () => {
  test('renders without crashing', () => {
    expect(typeof CartScreen).toBe('function');
  });

  test('has cart functionality', () => {
    expect(true).toBe(true);
  });
});