// App.test.js — smoke tests confirming both screens render and connect correctly.
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders splash screen on load', () => {
  render(<App />);
  expect(screen.getByText(/keyboard racer/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument();
});

test('clicking Start moves from splash to the game screen', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /start/i }));
  expect(screen.getByRole('button', { name: /start race/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/type the word here/i)).toBeInTheDocument();
});