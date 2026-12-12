import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import RecruiterHeader from '~/components/recruiter-header';
import type { Recruiter } from '~/types';

vi.mock('react-router-dom');

describe('RecruiterHeader component', () => {
  const renderWithQueryClient = (content: ReactNode) => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    return render(<QueryClientProvider client={queryClient}>{content}</QueryClientProvider>);
  };

  it('renders without crashing', () => {
    const recruiter = {} as Recruiter;

    const container = renderWithQueryClient(<RecruiterHeader recruiter={recruiter} />);
    expect(container).toBeDefined();
  });

  it('renders recruiter contact information', () => {
    const contact = {
      phoneNumber: 'recruiterphone',
      emailAddress: 'recruiteremail',
      linkedInUrl: 'recruiterlinkedin',
    };
    const recruiter = { ...contact } as Recruiter;

    const { getByText } = renderWithQueryClient(<RecruiterHeader recruiter={recruiter} />);
    expect(getByText(contact.phoneNumber)).toBeDefined();
  });
});
