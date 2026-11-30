import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import RecruitersNewPage from '~/pages/recruiters/new';
import { createRecruiter } from '~/services/api';

vi.mock('~/services/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/services/api')>();
  return { ...actual, createRecruiter: vi.fn() };
});

describe('RecruitersNewPage', () => {
  it('creates a recruiter and navigates to the new recruiter page', async () => {
    vi.mocked(createRecruiter).mockResolvedValue({ id: 42 });

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    // TODO: separate form from page; form data handling and api calls getting
    // tested in the same place suggests over-coupling
    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/recruiters/new']}>
          <Routes>
            <Route path="/recruiters/new" element={<RecruitersNewPage />} />
            <Route path="/recruiters/:id" element={<div>Recruiter created</div>} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );

    fireEvent.change(screen.getByRole('textbox', { name: /First name/ }), { target: { value: 'Rae' } });
    fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'rae@example.com' } });
    fireEvent.change(screen.getByLabelText('Phone number'), { target: { value: '555-0100' } });
    fireEvent.change(screen.getByLabelText('LinkedIn URL'), {
      target: { value: 'https://linkedin.com/in/rae' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create recruiter' }));

    await waitFor(() => {
      expect(createRecruiter).toHaveBeenCalledWith({
        firstName: 'Rae',
        lastName: 'Recruiter',
        emailAddress: 'rae@example.com',
        phoneNumber: '555-0100',
        linkedInUrl: 'https://linkedin.com/in/rae',
      });
      expect(screen.getByText('Recruiter created').textContent).toBe('Recruiter created');
    });
  });
});
