import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import RecruiterCard from '~/components/recruiter-header';
import type { Recruiter } from '~/types';

vi.mock('react-router-dom');

describe('RecruiterCard component', () => {
  const renderWithQueryClient = (content: ReactNode) => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    return render(<QueryClientProvider client={queryClient}>{content}</QueryClientProvider>);
  };

  it('renders without crashing', () => {
    const recruiter = {} as Recruiter;

    const container = renderWithQueryClient(<RecruiterCard recruiter={recruiter} />);
    expect(container).toBeDefined();
  });

  it('renders recruiter contact information', () => {
    const contact = {
      emailAddress: 'recruiteremail',
    };
    const recruiter = { ...contact } as Recruiter;

    const { getByText } = renderWithQueryClient(<RecruiterCard recruiter={recruiter} />);
    expect(getByText(contact.emailAddress)).toBeDefined();
  });
});
