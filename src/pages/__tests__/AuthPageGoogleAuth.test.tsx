import { fireEvent, render, screen, waitFor, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import AuthPage from '../AuthPage';
import { supabase } from '../../lib/supabase';

vi.mock('../../lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithOAuth: vi
        .fn()
        .mockResolvedValue({
          data: { provider: 'google', url: 'https://accounts.google.com' },
          error: null,
        }),
    },
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(cleanup);

describe('AuthPage Google OAuth & Guest removal', () => {
  it('renders Google sign-in button and omits guest mode on login page', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'Google bilan kirish' })).toBeInTheDocument();
    expect(screen.queryByText(/Mehmon sifatida davom etish/i)).not.toBeInTheDocument();
  });

  it('triggers supabase.auth.signInWithOAuth for google when clicked', async () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthPage />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Google bilan kirish' }));

    await waitFor(() =>
      expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/ielts`,
        },
      }),
    );
  });

  it('shows a localized error if Google provider is disabled in Supabase', async () => {
    vi.mocked(supabase.auth.signInWithOAuth).mockResolvedValueOnce({
      data: { provider: 'google', url: null },
      error: { message: 'Unsupported provider: provider is not enabled' },
    } as any);

    render(
      <MemoryRouter initialEntries={['/login']}>
        <AuthPage />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Google bilan kirish' }));

    expect(
      await screen.findByText("Google bilan kirish hozircha Supabase'da yoqilmagan."),
    ).toBeInTheDocument();
  });
});
