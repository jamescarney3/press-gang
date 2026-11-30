import { LinearProgress } from '@mui/material';
import { useParams } from 'react-router-dom';

import PageContainer from '~/components/page-container';
import RecruiterHeader from '~/components/recruiter-header';
import ApplicationsList from '~/components/applications-list';
import { useGetRecruiter } from '~/services/queries';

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
      <section>
        <RecruiterHeader recruiter={recruiter} />
      </section>
      <section>
        <h2>Applications</h2>
        <ApplicationsList jobApplications={recruiter.jobApplications || []} />
      </section>
    </PageContainer>
  );
};

export default RecruitersShowPage;
