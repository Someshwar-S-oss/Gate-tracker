import { renderHook, act } from '@testing-library/react';
import { useProgress } from '../src/hooks/useProgress';
import { test, expect, vi, beforeEach } from 'vitest';

beforeEach(() => {
  localStorage.clear();
});

test('toggles item and calculates stats', () => {
  // Mock date to July 22, 2026
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-07-22T00:00:00Z'));
  
  const { result } = renderHook(() => useProgress());
  
  expect(result.current.completedItems).toEqual([]);
  expect(result.current.stats.daysLeft).toBe(162);
  expect(result.current.stats.total).toBe(46);
  expect(result.current.stats.completed).toBe(0);
  expect(result.current.stats.velocity).toBe('2.0');
  
  act(() => {
    result.current.toggleItem('t1-1');
  });
  
  expect(result.current.completedItems).toContain('t1-1');
  expect(result.current.stats.completed).toBe(1);
  expect(result.current.stats.velocity).toBe('1.9');
  
  // Toggle off
  act(() => {
    result.current.toggleItem('t1-1');
  });
  
  expect(result.current.completedItems).not.toContain('t1-1');
  expect(result.current.stats.completed).toBe(0);
  expect(result.current.stats.velocity).toBe('2.0');

  vi.useRealTimers();
});

test('loads initial state from localStorage', () => {
  localStorage.setItem('gate_progress', JSON.stringify(['t1-1', 't2-1']));
  
  const { result } = renderHook(() => useProgress());
  
  expect(result.current.completedItems).toEqual(['t1-1', 't2-1']);
  expect(result.current.stats.completed).toBe(2);
});

test('handles non-array JSON in localStorage gracefully', () => {
  localStorage.setItem('gate_progress', JSON.stringify({ invalid: 'object' }));
  
  const { result } = renderHook(() => useProgress());
  
  expect(result.current.completedItems).toEqual([]);
  expect(result.current.stats.completed).toBe(0);

  act(() => {
    result.current.toggleItem('t1-1');
  });

  expect(result.current.completedItems).toEqual(['t1-1']);
});
