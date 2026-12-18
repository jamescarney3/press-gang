import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';

import QuestionsIndexPage from '~/pages/questions';
import { useGetQuestions } from '~/services/queries';
import type { QuestionSearchResult } from '~/types';

vi.mock('~/services/queries', () => ({
  useGetQuestions: vi.fn(),
}));

const question: QuestionSearchResult = {
  id: 8,
  prompt: 'Tell me about a challenge',
  answer: 'I solved it.',
  jobApplication: {
    id: 42,
    roleTitle: 'Engineer',
    company: { name: 'Acme' },
  },
};

const LocationSearch = () => {
  const location = useLocation();
  return <output>{location.search}</output>;
};

describe('QuestionsIndexPage', () => {
  afterEach(() => cleanup());

  it('uses the search term in the URL to load and display matching questions', () => {
    vi.mocked(useGetQuestions).mockReturnValue({
      isPending: false,
      isError: false,
      data: [question],
    } as ReturnType<typeof useGetQuestions>);

    render(
      <MemoryRouter initialEntries={['/questions?search=distributed+systems']}>
        <QuestionsIndexPage />
      </MemoryRouter>,
    );

    expect(useGetQuestions).toHaveBeenCalledWith({ search: 'distributed systems' });
    expect((screen.getByRole('textbox', { name: 'Search questions' }) as HTMLInputElement).value).toBe(
      'distributed systems',
    );
    expect(screen.getByText('Tell me about a challenge')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Acme — Engineer' }).getAttribute('href')).toBe('/job-applications/42');
  });

  it('writes submitted search terms to the browser URL', () => {
    vi.mocked(useGetQuestions).mockReturnValue({
      isPending: false,
      isError: false,
      data: [],
    } as ReturnType<typeof useGetQuestions>);

    render(
      <MemoryRouter initialEntries={['/questions']}>
        <QuestionsIndexPage />
        <LocationSearch />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole('textbox', { name: 'Search questions' }), {
      target: { value: '  system design  ' },
    });
    fireEvent.submit(screen.getByRole('form', { name: 'Search questions' }));

    expect(screen.getByText('?search=system+design').textContent).toBe('?search=system+design');
  });
});
