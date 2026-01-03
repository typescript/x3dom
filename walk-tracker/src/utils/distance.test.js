import { calculateDistance, formatDistance, formatTime } from './distance';

describe('Distance utilities', () => {
  test('calculates distance between two points', () => {
    const distance = calculateDistance(51.5074, -0.1278, 48.8566, 2.3522);
    expect(distance).toBeGreaterThan(300000);
    expect(distance).toBeLessThan(400000);
  });

  test('formats distance in meters', () => {
    expect(formatDistance(500)).toBe('500 m');
  });

  test('formats distance in kilometers', () => {
    expect(formatDistance(1500)).toBe('1.50 km');
  });

  test('formats time without hours', () => {
    expect(formatTime(90)).toBe('1:30');
  });

  test('formats time with hours', () => {
    expect(formatTime(3665)).toBe('1:01:05');
  });
});
