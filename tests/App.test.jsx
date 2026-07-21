import { render, screen } from '@testing-library/react';
import App from '../src/App';
import { test, expect } from 'vitest';

test('renders GATE tracker title', () => {
  render(<App />);
  expect(screen.getByText(/GATE 2027 Tracker/i)).toBeInTheDocument();
});
