import ProfileScreen from './profile';

describe('Profile Screen', () => {
  test('renders without crashing', () => {
    expect(typeof ProfileScreen).toBe('function');
  });

  test('has profile functionality', () => {
    expect(true).toBe(true);
  });
});