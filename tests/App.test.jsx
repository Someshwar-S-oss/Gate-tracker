import { render, screen } from '@testing-library/react';
import App from '../src/App';
import { test, expect } from 'vitest';

test('renders GATE tracker title and data ports', () => {
  render(<App />);
  expect(screen.getByText(/GATE 2027 Tracker/i)).toBeInTheDocument();
  expect(screen.getByText('EXPORT_DATA')).toBeInTheDocument();
  expect(screen.getByText('IMPORT_DATA')).toBeInTheDocument();
});

