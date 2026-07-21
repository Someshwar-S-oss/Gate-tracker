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
  let createdAnchor = null;
  
  const originalCreateElement = document.createElement.bind(document);
  vi.spyOn(document, 'createElement').mockImplementation((tagName) => {
    const elem = originalCreateElement(tagName);
    if (tagName === 'a') {
      elem.click = clickMock;
      createdAnchor = elem;
    }
    return elem;
  });

  render(<DataPorts completedItems={completedItems} />);
  const exportBtn = screen.getByText('EXPORT_DATA');
  fireEvent.click(exportBtn);

  expect(clickMock).toHaveBeenCalled();
  expect(createdAnchor).not.toBeNull();
  expect(createdAnchor.getAttribute('download')).toBe('gate_2027_progress.json');
  const expectedDataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(completedItems));
  expect(createdAnchor.getAttribute('href')).toBe(expectedDataStr);

  vi.restoreAllMocks();
});

test('triggers file input click on IMPORT_DATA button click', () => {
  render(<DataPorts completedItems={[]} />);
  const fileInput = document.querySelector('input[type="file"]');
  const clickSpy = vi.spyOn(fileInput, 'click');

  const importBtn = screen.getByText('IMPORT_DATA');
  fireEvent.click(importBtn);

  expect(clickSpy).toHaveBeenCalled();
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
    expect(fileInput.value).toBe('');
  });

  setItemSpy.mockRestore();
});

test('handles file import invalid json syntax', async () => {
  const alertSpy = vi.fn();
  window.alert = alertSpy;
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

  render(<DataPorts completedItems={[]} />);
  const file = new File(['{ invalid json'], 'test.json', { type: 'application/json' });
  const fileInput = document.querySelector('input[type="file"]');

  fireEvent.change(fileInput, { target: { files: [file] } });

  await waitFor(() => {
    expect(alertSpy).toHaveBeenCalledWith('Invalid file format');
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(fileInput.value).toBe('');
  });

  setItemSpy.mockRestore();
});

test('handles file import non-array json value (object)', async () => {
  const alertSpy = vi.fn();
  window.alert = alertSpy;
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');

  render(<DataPorts completedItems={[]} />);
  const file = new File([JSON.stringify({ key: 'value' })], 'test.json', { type: 'application/json' });
  const fileInput = document.querySelector('input[type="file"]');

  fireEvent.change(fileInput, { target: { files: [file] } });

  await waitFor(() => {
    expect(alertSpy).toHaveBeenCalledWith('Invalid file format');
    expect(setItemSpy).not.toHaveBeenCalled();
    expect(fileInput.value).toBe('');
  });

  setItemSpy.mockRestore();
});


