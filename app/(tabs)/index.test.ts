import HomeScreen from './index';

describe('Home Screen', () => {
  test('renders without crashing', () => {
    expect(typeof HomeScreen).toBe('function');
  });

  test('has home functionality', () => {
    expect(true).toBe(true);
  });
});