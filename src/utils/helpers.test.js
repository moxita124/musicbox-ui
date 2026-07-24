import { describe, it, expect } from 'vitest';
import { formatDuration } from './helpers';

describe('formatDuration helper', () => {
  it('should format normal values correctly', () => {
    expect(formatDuration(185)).toBe('03:05');
    expect(formatDuration(60)).toBe('01:00');
    expect(formatDuration(5)).toBe('00:05');
  });

  it('should format empty or invalid values to 00:00', () => {
    expect(formatDuration(null)).toBe('00:00');
    expect(formatDuration(undefined)).toBe('00:00');
    expect(formatDuration(NaN)).toBe('00:00');
  });
});
