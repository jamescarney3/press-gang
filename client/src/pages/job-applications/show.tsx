import { useParams } from 'react-router-dom';
import { FormControl, Grid, InputLabel, LinearProgress, MenuItem, Select } from '@mui/material';
import { type SelectChangeEvent } from '@mui/material';

import { useGetJobApplication, useGetRecruiters, useUpdateJobApplication } from '~/services/queries';
import PageContainer from '~/components/page-container';
import ApplicationStatusSelect from '~/components/application-status-select';
import ApplicationHeader from '~/components/application-header';
import ApplicationComment from '~/components/application-comment';
import ApplicationQuestion from '~/components/application-question';
import ApplicationCommentForm from '~/components/application-comment-form';
import { sortCommentsDescending } from '~/utils/sorting';
import type { JobApplication, Comment, Question, Recruiter } from '~/types';
import ApplicationQuestionForm from '~/components/application-question-form';

const JobApplicationsShowPage = () => {
  const { id } = useParams();

  const { isPending, isError, data: jobApplication } = useGetJobApplication(Number(id));
  const { isPending: recruitersPending, isError: recruitersError, data: recruiters = [] } = useGetRecruiters();

  const updateJobApplicationMutation = useUpdateJobApplication(Number(id));

  const updateJobApplicationStatus = (status: JobApplication['status']) => {
    updateJobApplicationMutation.mutate({ status } as Record<string, unknown>);
  };

  const updateJobApplicationRecruiter = (recruiterId: number | null) => {
    updateJobApplicationMutation.mutate({ recruiterId });
  };

  const handleChangeRecruiter = (e: SelectChangeEvent) => {
    const recruiterId = e.target.value;
    updateJobApplicationRecruiter(recruiterId === '' ? null : Number(recruiterId));
  };

  if (isPending) return <LinearProgress />;
  if (isError) return <div>Error</div>;
  return (
    <PageContainer>
      <section>
        <ApplicationHeader jobApplication={jobApplication} />
      </section>
      <section>
        <ApplicationStatusSelect
          onChange={(value: JobApplication['status']) => updateJobApplicationStatus(value)}
          value={jobApplication.status}
        />
        <FormControl sx={{ minWidth: 240, mt: 2 }}>
          <InputLabel id="application-recruiter-label">Recruiter</InputLabel>
          <Select
            labelId="application-recruiter-label"
            label="Recruiter"
            value={jobApplication.recruiterId ?? ''}
            disabled={recruitersPending || recruitersError}
            onChange={handleChangeRecruiter}
          >
            <MenuItem value="">None</MenuItem>
            {recruiters.map((recruiter: Recruiter) => (
              <MenuItem key={`recruiter-option-${recruiter.id}`} value={recruiter.id}>
                {recruiter.firstName} {recruiter.lastName}
              </MenuItem>
            ))}
          </Select>
          {recruitersError && <div role="alert">Unable to load recruiters.</div>}
        </FormControl>
      </section>
      <Grid container spacing={2} sx={{ p: 2 }}>
        <Grid size={6}>
          <ApplicationCommentForm commentableId={jobApplication.id} />
          <div>
            <h2>Comments</h2>
            {sortCommentsDescending(jobApplication.comments).map((comment: Comment) => (
              <ApplicationComment application={jobApplication} comment={comment} key={`comment-${comment.id}`} />
            ))}
          </div>
        </Grid>
        <Grid size={6}>
          <ApplicationQuestionForm jobApplicationId={jobApplication.id} />
          <div>
            <h2>Questions and Answers</h2>
            {jobApplication.questions.map((question: Question) => (
              <ApplicationQuestion application={jobApplication} question={question} key={`comment-${question.id}`} />
            ))}
          </div>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default JobApplicationsShowPage;
