import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, within } from '@testing-library/react';

import ApplicationComment from '~/components/application-comment';
import { useDeleteJobApplicationComment } from '~/services/queries';
import type { Comment, JobApplication } from '~/types';

const { mutate } = vi.hoisted(() => ({ mutate: vi.fn() }));

vi.mock('~/services/queries', () => ({
  useDeleteJobApplicationComment: vi.fn(() => ({ mutate })),
}));

describe('ApplicationComment component', () => {
  it('renders without crashing', () => {
    const comment = {
      createdAtYmd: '2026-12-14',
      text: '**Comment text**',
    } as Comment;
    const application = { id: 1 } as JobApplication;

    const container = render(<ApplicationComment comment={comment} application={application} />);
    expect(container).toBeDefined();
  });

  it('calls the delete mutation for the comment when its delete button is clicked', () => {
    const comment = { id: 2, createdAtYmd: '2026-12-14', text: 'Comment text' } as Comment;
    const application = { id: 1 } as JobApplication;

    const { container } = render(<ApplicationComment comment={comment} application={application} />);
    fireEvent.click(within(container).getByRole('button'));

    expect(useDeleteJobApplicationComment).toHaveBeenCalledWith(application.id, comment.id);
    expect(mutate).toHaveBeenCalledOnce();
  });
});
