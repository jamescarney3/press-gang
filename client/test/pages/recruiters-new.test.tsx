import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import RecruitersNewPage from '~/pages/recruiters/new';
import { createRecruiter, uploadImage } from '~/services/api';

vi.mock('~/services/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/services/api')>();
  return { ...actual, createRecruiter: vi.fn(), uploadImage: vi.fn() };
});

/**
 * TODO: need to get the query client provider outside the whole tree - write a harness-
 * specific render method that injects the router and the query client provider and just
 * renders jsx children inside them. alternatively, mock all of that if the effort isn't
 * too prohibitive
 *
 * this whole test file is kind of a smoke test for whether it's annoying to test pages
 * currently and things aren't looking ideal
 */
describe('RecruitersNewPage', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const renderPage = () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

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
  };

  const fillForm = () => {
    fireEvent.change(screen.getByRole('textbox', { name: /First name/ }), { target: { value: 'Rae' } });
    fireEvent.change(screen.getByLabelText('Last name'), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'rae@example.com' } });
    fireEvent.change(screen.getByLabelText('Phone number'), { target: { value: '555-0100' } });
    fireEvent.change(screen.getByLabelText('LinkedIn URL'), {
      target: { value: 'https://linkedin.com/in/rae' },
    });
  };

  it('creates a recruiter without an avatar and navigates to the new recruiter page', async () => {
    vi.mocked(createRecruiter).mockResolvedValue({ id: 42 });
    renderPage();
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Create recruiter' }));

    await waitFor(() => {
      expect(createRecruiter).toHaveBeenCalledWith({
        recruiter: {
          firstName: 'Rae',
          lastName: 'Recruiter',
          emailAddress: 'rae@example.com',
          phoneNumber: '555-0100',
          linkedInUrl: 'https://linkedin.com/in/rae',
        },
        avatarUploadId: undefined,
      });
      expect(screen.getByText('Recruiter created').textContent).toBe('Recruiter created');
    });
    expect(uploadImage).not.toHaveBeenCalled();
  });

  it('uploads an avatar before creating a recruiter', async () => {
    vi.mocked(uploadImage).mockResolvedValue({ id: 7 });
    vi.mocked(createRecruiter).mockResolvedValue({ id: 42 });
    renderPage();
    fillForm();
    vi.stubGlobal('File', window.File);
    const avatar = new window.File(['avatar'], 'avatar.png', { type: 'image/png' });
    const avatarInput = screen.getByLabelText('Avatar') as HTMLInputElement;
    fireEvent.change(avatarInput, { target: { files: [avatar] } });
    const NativeFormData = window.FormData;
    vi.stubGlobal(
      'FormData',
      class extends NativeFormData {
        constructor(form?: HTMLFormElement) {
          super(form);
          const selectedAvatar = form?.querySelector<HTMLInputElement>('input[name="avatar"]')?.files?.[0];
          if (selectedAvatar) this.set('avatar', selectedAvatar);
        }
      },
    );
    fireEvent.click(screen.getByRole('button', { name: 'Create recruiter' }));

    await waitFor(() => {
      expect(uploadImage).toHaveBeenCalledWith(avatar);
      expect(createRecruiter).toHaveBeenCalledWith({
        recruiter: {
          firstName: 'Rae',
          lastName: 'Recruiter',
          emailAddress: 'rae@example.com',
          phoneNumber: '555-0100',
          linkedInUrl: 'https://linkedin.com/in/rae',
        },
        avatarUploadId: 7,
      });
      expect(screen.getByText('Recruiter created').textContent).toBe('Recruiter created');
    });
  });
});
