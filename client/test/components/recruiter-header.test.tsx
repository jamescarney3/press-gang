import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';

import RecruiterHeader from '~/components/recruiter-header';
import type { Recruiter } from '~/types';

vi.mock('react-router-dom');

describe('RecruiterHeader component', () => {
  it('renders without crashing', () => {
    const recruiter = {} as Recruiter;

    const container = render(<RecruiterHeader recruiter={recruiter} />);
    expect(container).toBeDefined();
  });

  it('renders recruiter contact information', () => {
    const contact = {
      phoneNumber: 'recruiterphone',
      emailAddress: 'recruiteremail',
      linkedInUrl: 'recruiterlinkedin',
    };
    const recruiter = { ...contact } as Recruiter;

    const { getByText } = render(<RecruiterHeader recruiter={recruiter} />);
    expect(getByText(contact.phoneNumber)).toBeDefined();
  });
});
