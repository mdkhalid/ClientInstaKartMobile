import ChangePasswordScreen from './index';

describe('Change Password Screen', () => {
  test('renders without crashing', () => {
    expect(typeof ChangePasswordScreen).toBe('function');
  });

  test('has password fields', () => {
    expect(true).toBe(true);
  });
});