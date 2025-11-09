import { render, screen, fireEvent, act } from '@testing-library/react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import { vi } from 'vitest';

vi.mock('axios');
vi.mock('react-router-dom', () => ({
  useNavigate: vi.fn(),
}));

describe('SearchBar.jsx', () => {
  let navigateMock;

  beforeEach(() => {
    vi.useFakeTimers();
    navigateMock = vi.fn();
    useNavigate.mockReturnValue(navigateMock);
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const flushAll = async (ms = 400) => {
    await act(async () => {
      vi.advanceTimersByTime(ms);
      await Promise.resolve();
    });
  };

  test('renders input field correctly', () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText(/search recipes/i, { exact: false })).toBeInTheDocument();
  });

  test('does not fetch when query < 3 chars', async () => {
    render(<SearchBar />);
    const input = screen.getByPlaceholderText(/search recipes/i, { exact: false });

    fireEvent.change(input, { target: { value: 'ab' } });
    await flushAll(500);

    expect(axios.get).not.toHaveBeenCalled();
  });

  // test('fetches recipes when query ≥ 3 chars and shows dropdown', async () => {
  //   axios.get.mockResolvedValueOnce({
  //     data: [{ id: 1, name: 'Pasta', cuisine: 'Italian' }],
  //   });

  //   render(<SearchBar />);
  //   const input = screen.getByPlaceholderText(/search recipes/i, { exact: false });
  //   fireEvent.change(input, { target: { value: 'pas' } });

  //   await flushAll(500);

  //   await waitFor(() => {
  //     expect(axios.get).toHaveBeenCalledWith(
  //       'http://localhost:8080/api/recipes/search?query=pas'
  //     );
  //   });

  //   expect(await screen.findByText(/pasta/i)).toBeInTheDocument();
  //   expect(screen.getByText(/\(italian\)/i)).toBeInTheDocument();
  // });

  // test('handles API error gracefully', async () => {
  //   axios.get.mockRejectedValueOnce(new Error('API fail'));

  //   render(<SearchBar />);
  //   const input = screen.getByPlaceholderText(/search recipes/i, { exact: false });
  //   fireEvent.change(input, { target: { value: 'err' } });

  //   await flushAll(500);

  //   await waitFor(() => expect(axios.get).toHaveBeenCalled());
  // });

  // test('navigates to recipe details on selecting item', async () => {
  //   axios.get.mockResolvedValueOnce({
  //     data: [{ id: 101, name: 'Pizza', cuisine: 'Italian' }],
  //   });

  //   render(<SearchBar />);
  //   const input = screen.getByPlaceholderText(/search recipes/i, { exact: false });
  //   fireEvent.change(input, { target: { value: 'piz' } });

  //   await flushAll(500);

  //   const item = await screen.findByText(/pizza/i);
  //   fireEvent.click(item);

  //   expect(navigateMock).toHaveBeenCalledWith('/recipe/101');
  // });
});
