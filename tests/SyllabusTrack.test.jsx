import { render, screen, fireEvent } from '@testing-library/react';
import { SyllabusTrack } from '../src/components/SyllabusTrack';
import { test, expect, vi } from 'vitest';

test('renders section and calls toggle on click', () => {
  const section = {
    title: "Math", color: "#f00", topics: [{id: 't1', title: 'Logic'}]
  };
  const toggle = vi.fn();
  render(<SyllabusTrack section={section} completedItems={[]} onToggle={toggle} />);
  
  const btn = screen.getByRole('button', { name: /Logic/i });
  fireEvent.click(btn);
  expect(toggle).toHaveBeenCalledWith('t1');
});
