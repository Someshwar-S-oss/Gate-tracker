import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { DataPorts } from '../src/components/DataPorts';
import { test, expect, vi } from 'vitest';

test('renders EXPORT_DATA and IMPORT_DATA buttons', () => {
  render(<DataPorts completedItems={['item-1', 'item-2']} />);
  expect(screen.getByText('EXPORT_DATA')).toBeInTheDocument();
  expect(screen.getByText('IMPORT_DATA')).toBeInTheDocument();
});

test('handles export data click', () => {
  const completedItems = ['algo-1', 'algo-2'];
  const clickMock = vi.fn();
  
  // Mock document.createElement for 'a' tag
  const originalCreateElement = document.createElement.bind(document);
  vi.spyOn(document, 'createElement').mockImplementation((tagName) => {
    const elem = originalCreateElement(tagName);
    if (tagName === 'a') {
      elem.click = clickMock;
    }
    return elem;
  });

  render(<DataPorts completedItems={completedItems} />);
  const exportBtn = screen.getByText('EXPORT_DATA');
  fireEvent.click(exportBtn);

  expect(clickMock).toHaveBeenCalled();
  vi.restoreAllMocks();
});

test('handles file import valid json', async () => {
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
  const reloadMock = vi.fn();
  
  Object.defineProperty(window, 'location', {
    configurable: true,
    value: { reload: reloadMock }
  });

  render(<DataPorts completedItems={[]} />);
  const file = new File([JSON.stringify(['algo-1'])], 'test.json', { type: 'application/json' });
  const fileInput = document.querySelector('input[type="file"]');
  
  fireEvent.change(fileInput, { target: { files: [file] } });

  await waitFor(() => {
    expect(setItemSpy).toHaveBeenCalledWith('gate_progress', JSON.stringify(['algo-1']));
    expect(reloadMock).toHaveBeenCalled();
  });

  setItemSpy.mockRestore();
});
