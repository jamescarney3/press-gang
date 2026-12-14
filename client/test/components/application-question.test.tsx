import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, within } from '@testing-library/react';

import ApplicationQuestion from '~/components/application-question';
import { useDeleteJobApplicationComment } from '~/services/queries';
import type { JobApplication, Question } from '~/types';

// declare this with vi.hoisted to get assigned before mocking the queries module
const mockedMutate = vi.hoisted(() => vi.fn());

vi.mock('~/services/queries', () => ({
  useDeleteJobApplicationComment: vi.fn(() => ({ mutate: mockedMutate })),
}));

describe('ApplicationQuestion component', () => {
  it('renders without crashing', () => {
    const question = {
      createdAtYmd: '2026-12-14',
      prompt: 'Question prompt',
      answer: 'Question answer',
    } as Question;
    const application = { id: 1 } as JobApplication;

    const container = render(<ApplicationQuestion question={question} application={application} />);
    expect(container).toBeDefined();
  });

  it('calls the delete mutation for the question when its delete button is clicked', () => {
    const question = {
      id: 2,
      createdAtYmd: '2026-12-14',
      prompt: 'Question prompt',
      answer: 'Question answer',
    } as Question;
    const application = { id: 1 } as JobApplication;

    const { container } = render(<ApplicationQuestion question={question} application={application} />);
    fireEvent.click(within(container).getByRole('button'));

    expect(useDeleteJobApplicationComment).toHaveBeenCalledWith(application.id, question.id);
    expect(mockedMutate).toHaveBeenCalledOnce();
  });
});
