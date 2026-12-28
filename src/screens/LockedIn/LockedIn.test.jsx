import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import LockedIn from './LockedIn';
import { GraphDataProvider } from './GraphDataContext';

const mockZoomToFit = jest.fn();
let mockGraphProps;
jest.mock('react-force-graph-3d', () => {
  const React = require('react');
  return React.forwardRef((props, ref) => {
    mockGraphProps = props;
    React.useImperativeHandle(ref, () => ({ zoomToFit: mockZoomToFit }));
    return <div data-testid="graph" />;
  });
});
jest.mock('stemmer', () => ({ stemmer: input => input }));

const graph = {
  nodes: [
    { id: '1', name: 'Alex', company: 'Example', position: 'Engineer', size: 2 },
    { id: '2', name: 'Sam', company: 'Sample', position: 'Teacher', size: 1 }
  ],
  links: [{ source: '1', target: '2', thickness: 1 }]
};

const originalFetch = global.fetch;
afterEach(() => {
  global.fetch = originalFetch;
  jest.clearAllMocks();
});

function renderDemo() {
  render(<MemoryRouter><GraphDataProvider><LockedIn /></GraphDataProvider></MemoryRouter>);
}

test('uses unique node IDs, supports search and resets the graph camera', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => graph });
  renderDemo();
  await screen.findByTestId('graph');
  expect(mockGraphProps.nodeId).toBe('id');
  expect(mockGraphProps.nodeAutoColorBy(graph.nodes[0])).toBe(1);

  fireEvent.click(screen.getByRole('button', { name: 'Open profile search' }));
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'engineer' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search profiles' }));
  expect(screen.getByRole('button', { name: /Alex/ })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /Sam/ })).not.toBeInTheDocument();

  fireEvent.change(screen.getByLabelText('Results:'), { target: { value: '2' } });
  expect(screen.queryByRole('button', { name: /Sam/ })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Alex/ }));
  expect(screen.getByRole('heading', { name: 'Alex' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Reset camera' }));
  expect(mockZoomToFit).toHaveBeenCalledWith(800, 40);
});

test('offers retry if the graph cannot load', async () => {
  global.fetch = jest.fn()
    .mockRejectedValueOnce(new Error('Offline'))
    .mockResolvedValueOnce({ ok: true, json: async () => graph });
  renderDemo();
  await screen.findByRole('alert');
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
  await waitFor(() => expect(screen.getByTestId('graph')).toBeInTheDocument());
});
