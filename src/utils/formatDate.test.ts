import { describe, it, expect, vi } from 'vitest';
import { formatRelativeTime, formatFullDate, formatJoinedDate } from './formatDate';

describe('formatRelativeTime', () => {
  it('returns "just now" for very recent dates', () => {
    const now = new Date();
    const result = formatRelativeTime(now.toISOString());
    expect(result).toBe('just now');
  });

  it('returns minutes for dates within an hour', () => {
    const fiveMinsAgo = new Date(Date.now() - 5 * 60 * 1000);
    const result = formatRelativeTime(fiveMinsAgo.toISOString());
    expect(result).toBe('5m');
  });

  it('returns hours for dates within a day', () => {
    const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000);
    const result = formatRelativeTime(threeHoursAgo.toISOString());
    expect(result).toBe('3h');
  });

  it('returns days for dates within a week', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
    const result = formatRelativeTime(twoDaysAgo.toISOString());
    expect(result).toBe('2d');
  });

  it('returns formatted date for older dates', () => {
    const oldDate = new Date('2026-01-01T00:00:00Z');
    const result = formatRelativeTime(oldDate.toISOString());
    expect(result).toMatch(/Jan\s+\d+/);
  });
});

describe('formatFullDate', () => {
  it('formats date with full month name', () => {
    const date = new Date('2026-01-15T00:00:00Z');
    const result = formatFullDate(date.toISOString());
    expect(result).toBe('January 15, 2026');
  });
});

describe('formatJoinedDate', () => {
  it('formats date with month and year only', () => {
    const date = new Date('2026-01-15T00:00:00Z');
    const result = formatJoinedDate(date.toISOString());
    expect(result).toBe('January 2026');
  });
});