import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';
import Header from '../components/Header';
import { Outlet } from 'react-router-dom';

// Mock react-router-dom Outlet & Header
vi.mock('react-router-dom', () => ({
  Outlet: vi.fn(() => <div data-testid="mock-outlet" />),
}));

vi.mock('../components/Header', () => ({
  __esModule: true,
  default: vi.fn(() => <div data-testid="mock-header" />),
}));

describe('App.jsx', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders initializing state and switches to ready when recipes exist', async () => {
    // mock search endpoint returning non-empty array
    global.fetch = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: 'Pasta' }],
      });

    render(<App />);

    // initial state
    expect(screen.getByText(/initializing recipes/i)).toBeInTheDocument();

    // waits for ready state
    await waitFor(() => {
      expect(screen.queryByText(/initializing recipes/i)).not.toBeInTheDocument();
    });
  });

  it('calls /load when DB empty', async () => {
    global.fetch = vi.fn()
      // first search => empty list
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      // /load call
      .mockResolvedValueOnce({ ok: true })
      // re-fetch after load
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: 'Loaded Recipe' }],
      });

    render(<App />);
    expect(screen.getByText(/initializing recipes/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByText(/initializing recipes/i)).not.toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/\/load/), { method: 'POST' });
  });

  it('shows error when initialization fails', async () => {
    global.fetch = vi.fn().mockRejectedValueOnce(new Error('Network failed'));

    render(<App />);
    expect(screen.getByText(/initializing recipes/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/failed to initialize recipes/i)).toBeInTheDocument();
    });
  });
});
