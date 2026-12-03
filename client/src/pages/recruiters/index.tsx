import { LinearProgress, Button, Box } from '@mui/material';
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
      <Box>
        <Button component={Link} to="new" variant="contained">
          New Recruiter
        </Button>
      </Box>
      <Box>
        {recruiters.map((recruiter: Recruiter) => (
          <RecruiterCard key={`recruiter-${recruiter.id}`} recruiter={recruiter} />
        ))}
      </Box>
    </PageContainer>
  );
};

export default RecruitersIndexPage;
