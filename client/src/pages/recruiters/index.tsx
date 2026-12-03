import { LinearProgress, Button } from '@mui/material';
import { Link } from 'react-router-dom';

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
      <section>
        <Button component={Link} variant="contained" color="primary" size="large" to="new">
          New Recruiter
        </Button>
      </section>
      <section>
        {recruiters.map((recruiter: Recruiter) => (
          <RecruiterCard key={`recruiter-${recruiter.id}`} recruiter={recruiter} />
        ))}
      </section>
    </PageContainer>
  );
};

export default RecruitersIndexPage;
