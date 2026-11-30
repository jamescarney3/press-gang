import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';

import RecruiterCard from '~/components/recruiter-header';
import type { Recruiter } from '~/types';

vi.mock('react-router-dom');

describe('RecruiterCard component', () => {
  it('renders without crashing', () => {
    const recruiter = {} as Recruiter;

    const container = render(<RecruiterCard recruiter={recruiter} />);
    expect(container).toBeDefined();
  });

  it('renders recruiter contact information', () => {
    const contact = {
      emailAddress: 'recruiteremail',
    };
    const recruiter = { ...contact } as Recruiter;

    const { getByText } = render(<RecruiterCard recruiter={recruiter} />);
    expect(getByText(contact.emailAddress)).toBeDefined();
  });
});
