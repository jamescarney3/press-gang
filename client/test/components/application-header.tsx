import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';

import ApplicationHeader from '~/components/application-header';
import type { JobApplication } from '~/types';

vi.mock('react-router-dom');

describe('ApplicationHeader component', () => {
  it('renders without crashing', () => {
    const jobApplication = {} as JobApplication;

    const container = render(<ApplicationHeader jobApplication={jobApplication} />);
    expect(container).toBeDefined();
  });

  it('renders recruiter contact information', () => {
    const application = {
      company: { name: 'company name' },
      roleTitle: 'role title',
      applicationDate: 'recruiterlinkedin',
      status: 'some status',
    };
    const jobApplication = { ...application } as unknown as JobApplication;

    const { getByText } = render(<ApplicationHeader jobApplication={jobApplication} />);
    expect(getByText(application.company.name)).toBeDefined();
    expect(getByText(application.roleTitle)).toBeDefined();
    expect(getByText(application.applicationDate)).toBeDefined();
    expect(getByText(application.status)).toBeDefined();
  });
});
