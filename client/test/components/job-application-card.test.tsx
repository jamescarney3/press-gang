import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';

import JobApplicationCard from '~/components/job-application-card';
import type { JobApplication } from '~/types';

vi.mock('react-router-dom');

describe('ApplicationList component', () => {
  it('renders without crashing', () => {
    const jobApplication = {} as JobApplication;
    const container = render(<JobApplicationCard jobApplication={jobApplication} />);
    expect(container).toBeDefined();
  });
});
