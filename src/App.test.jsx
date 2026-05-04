import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('renders the Agency Showcase header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Agency Showcase/i);
  expect(headerElement).toBeInTheDocument();
});