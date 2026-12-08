import { LinearProgress } from '@mui/material';
import { useParams } from 'react-router-dom';

import PageContainer from '~/components/page-container';
import RecruiterHeader from '~/components/recruiter-header';
import JobApplicationCard from '~/components/job-application-card';
import { useGetRecruiter } from '~/services/queries';
import type { JobApplication } from '~/types';

const RecruitersShowPage = () => {
  const { id } = useParams();
  const { isPending, isError, data: recruiter } = useGetRecruiter(Number(id));

  if (isPending) {
    return (
      <PageContainer>
        <LinearProgress />
      </PageContainer>
    );
  }

  if (isError || !recruiter) return <PageContainer>page error</PageContainer>;

  return (
    <PageContainer>
      <RecruiterHeader recruiter={recruiter} />
      <h2>Applications</h2>
      {recruiter.jobApplications.map((jobApplication: JobApplication) => (
        <JobApplicationCard jobApplication={jobApplication} key={`recruiter-job-application-${jobApplication.id}`} />
      ))}
      {/*<ApplicationsList jobApplications={recruiter.jobApplications || []} />*/}
    </PageContainer>
  );
};

export default RecruitersShowPage;
