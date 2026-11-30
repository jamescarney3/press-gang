import { LinearProgress } from '@mui/material';

import PageContainer from '~/components/page-container';
import RecruiterCard from '~/components/recruiter-card';
import { useGetRecruiters } from '~/services/queries';
import type { Recruiter } from '~/types';

const RecruitersIndexPage = () => {
  const { isPending, isError, data: recruiters = [] } = useGetRecruiters();

  if (isPending) {
    return (
      <PageContainer>
        <LinearProgress />
      </PageContainer>
    );
  }

  if (isError) return <PageContainer>page error</PageContainer>;

  return (
    <PageContainer>
      <h1>Recruiters</h1>
      {recruiters.map((recruiter: Recruiter) => (
        <RecruiterCard key={`recruiter-${recruiter.id}`} recruiter={recruiter} />
      ))}
    </PageContainer>
  );
};

export default RecruitersIndexPage;
