import { render, screen } from '@testing-library/react';
import Header from '../components/Header';
import { MemoryRouter } from 'react-router-dom';

test('renders header with app name', () => {
  render(
  <MemoryRouter>
  <Header />
  </MemoryRouter>
  );
  expect(screen.getByText(/recipe/i)).toBeInTheDocument();
});
