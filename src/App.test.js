import { render, screen } from '@testing-library/react';
import App from './App';

test('renders calculator keys', () => {
  render(<App />);
  expect(screen.getByText('1')).toBeInTheDocument();
  expect(screen.getByText('0')).toBeInTheDocument();
  expect(screen.getByText('9')).toBeInTheDocument();
  expect(screen.getByText('+')).toBeInTheDocument();
  expect(screen.getByText('-')).toBeInTheDocument();
  expect(screen.getByText('x')).toBeInTheDocument();
  expect(screen.getByText('/')).toBeInTheDocument();
  expect(screen.getByText('C')).toBeInTheDocument();
  expect(screen.getByText('DEL')).toBeInTheDocument();
  expect(screen.getByText('=')).toBeInTheDocument();
});
