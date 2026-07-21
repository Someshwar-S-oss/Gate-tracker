import { render, screen } from '@testing-library/react';
import { Dashboard } from '../src/components/Dashboard';
import { test, expect } from 'vitest';

test('displays velocity and progress', () => {
  const stats = { total: 50, completed: 10, velocity: '2.5', daysLeft: 100 };
  render(<Dashboard stats={stats} />);
  expect(screen.getByText(/TARGET: 2.5 TOPICS \/ WEEK/i)).toBeInTheDocument();
  expect(screen.getByText(/20%/i)).toBeInTheDocument();
});
