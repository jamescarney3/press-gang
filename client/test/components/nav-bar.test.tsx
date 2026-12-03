import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import NavBar from '~/components/nav-bar';

const mockMatchMedia = (matches: boolean) => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
};

beforeEach(() => mockMatchMedia(true));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('NavBar component', () => {
  it('renders the brand and opens the mobile navigation menu', async () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Press Gang' }).getAttribute('href')).toBe('/');

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));

    const newApplicationItem = await screen.findByRole('menuitem', { name: 'New Application' });
    expect(newApplicationItem.getAttribute('href')).toBe('/job-applications/new');

    fireEvent.keyDown(newApplicationItem, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('menu')).toBeNull();
    });
  });

  it('closes the mobile menu after selecting a destination', async () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    fireEvent.click(await screen.findByRole('menuitem', { name: 'New Application' }));

    await waitFor(() => {
      expect(screen.queryByRole('menu')).toBeNull();
    });
  });

  it('shows the navigation link on larger screens', () => {
    mockMatchMedia(false);

    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'New Application' }).getAttribute('href')).toBe('/job-applications/new');
    expect(screen.queryByRole('button', { name: 'Open navigation menu' })).toBeNull();
  });
});
