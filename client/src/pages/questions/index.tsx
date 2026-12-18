import { Card, CardContent, LinearProgress, Stack, Typography } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';

import MarkdownContent from '~/components/markdown-content';
import PageContainer from '~/components/page-container';
import QuestionSearchForm from '~/components/question-search-form';
import { useGetQuestions } from '~/services/queries';
import type { QuestionSearchResult } from '~/types';

const QuestionsIndexPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search')?.trim() ?? '';
  const { isPending, isError, data: questions = [] } = useGetQuestions(search ? { search } : {});

  const handleSearch = (nextSearch: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextSearch) {
      nextParams.set('search', nextSearch);
    } else {
      nextParams.delete('search');
    }

    setSearchParams(nextParams);
  };

  return (
    <PageContainer>
      <h1>Questions</h1>
      <QuestionSearchForm key={search} initialSearch={search} onSearch={handleSearch} />

      {isPending && <LinearProgress aria-label="Loading questions" />}
      {isError && <p role="alert">Unable to load questions.</p>}
      {!isPending && !isError && questions.length === 0 && <p>No questions found.</p>}

      {!isPending && !isError && questions.length > 0 && (
        <Stack component="ul" sx={{ p: 0, gap: 2 }}>
          {questions.map((question: QuestionSearchResult) => (
            <Card component="li" key={`question-${question.id}`}>
              <CardContent>
                <Typography component={Link} to={`/job-applications/${question.jobApplication.id}`} variant="subtitle1">
                  {question.jobApplication.company.name} — {question.jobApplication.roleTitle}
                </Typography>
                <Typography component="h2" variant="h6">
                  Prompt
                </Typography>
                <MarkdownContent content={question.prompt} />
                <Typography component="h2" variant="h6">
                  Answer
                </Typography>
                <MarkdownContent content={question.answer} />
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </PageContainer>
  );
};

export default QuestionsIndexPage;
