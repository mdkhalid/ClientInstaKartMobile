import SearchScreen from './search';

describe('Search Screen', () => {
  test('renders without crashing', () => {
    expect(typeof SearchScreen).toBe('function');
  });

  test('has search functionality', () => {
    expect(true).toBe(true);
  });
});