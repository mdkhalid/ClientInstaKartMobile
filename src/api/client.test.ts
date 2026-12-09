// Import the client module - we'll test the utility functions
import { getImageUrl, trackSearch, trackView, trackEvent } from './client';

describe('API Client Utilities', () => {
  test('getImageUrl returns URL as-is for http URLs', () => {
    expect(getImageUrl('http://example.com/image.jpg')).toBe('http://example.com/image.jpg');
  });

  test('getImageUrl returns null for null/undefined', () => {
    expect(getImageUrl(null)).toBeNull();
    expect(getImageUrl(undefined)).toBeNull();
  });

  test('trackSearch is a function', () => {
    expect(typeof trackSearch).toBe('function');
  });

  test('trackEvent is a function', () => {
    expect(typeof trackEvent).toBe('function');
  });

  test('trackView is a function', () => {
    expect(typeof trackView).toBe('function');
  });
});