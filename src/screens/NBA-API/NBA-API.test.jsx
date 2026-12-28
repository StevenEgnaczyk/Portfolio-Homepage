import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import NBA_API from './NBA-API';

const originalFetch = global.fetch;
const originalCreate = URL.createObjectURL;
const originalRevoke = URL.revokeObjectURL;
afterEach(() => {
  global.fetch = originalFetch;
  URL.createObjectURL = originalCreate;
  URL.revokeObjectURL = originalRevoke;
});

function renderDemo() {
  return render(<MemoryRouter><NBA_API /></MemoryRouter>);
}

test('submits selected values and displays a validated image; revokes the image URL on unmount', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, blob: async () => new Blob(['chart'], { type: 'image/png' }) });
  URL.createObjectURL = jest.fn().mockReturnValue('blob:chart');
  URL.revokeObjectURL = jest.fn();
  const { unmount } = renderDemo();
  expect(screen.getByLabelText('Season')).toHaveValue('2026-27');
  fireEvent.change(screen.getByLabelText('Season'), { target: { value: '2025-26' } });
  fireEvent.change(screen.getByLabelText('Select NBA Team:'), { target: { value: 'Boston Celtics' } });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  const image = await screen.findByRole('img', { name: 'Boston Celtics, 2025-26: Points vs. opponent Rebounds' });
  expect(image).toHaveAttribute('src', 'blob:chart');
  expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual({
    season: '2025-26', team: 'Boston Celtics', stat1: 'Points', stat2: 'Rebounds'
  });
  unmount();
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:chart');
});

test('keeps the previous chart and enables retry when the service returns a non-image', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, blob: async () => new Blob(['error'], { type: 'application/json' }) });
  renderDemo();
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  await screen.findByRole('alert');
  expect(screen.getByRole('img', { name: 'Example NBA statistics visualization' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Submit' })).toBeEnabled();
});
