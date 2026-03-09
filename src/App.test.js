import { render, screen } from '@testing-library/react';
import App from './App';

test('renders fake job detector', () => {
  render(<App />);
  const linkElement = screen.getByText(/fakejobai/i);
  expect(linkElement).toBeInTheDocument();
});