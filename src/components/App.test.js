import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import App from '../App';

jest.mock('react-ga4', () => ({ initialize: jest.fn(), send: jest.fn() }));
jest.mock('./background/ShipsBackground', () => () => null);

beforeEach(() => {
  window.history.replaceState({}, '', '/');
});

test('renders the portfolio and its main navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Steven Egnaczyk' })).toBeInTheDocument();
  expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
  expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
});

test('unknown routes offer a path back to the portfolio', () => {
  window.history.replaceState({}, '', '/missing-page');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Back to portfolio' })).toHaveAttribute('href', '/');
});
