import { LinearProgress, Box } from '@mui/material';

import PageContainer from '~/components/page-container';
import JobApplicationCard from '~/components/job-application-card';
import { useGetJobApplications, useGetCompanies } from '~/services/queries';
import type { JobApplication, Company } from '~/types';

const useHomePageState = () => {
  const jobApplicationsQuery = useGetJobApplications();
  const companiesQuery = useGetCompanies();

  const isPending = [jobApplicationsQuery.isPending, companiesQuery.isPending].some(Boolean);

  const errors = [jobApplicationsQuery.error, companiesQuery.error];
  const isError = errors.some(Boolean);

  const jobApplicationsData = jobApplicationsQuery.data || [];
  const companiesData = companiesQuery.data || [];

  const jobApplications = jobApplicationsData.map((jobApplication: JobApplication) => {
    const company = companiesData.find((current: Company) => current.id === jobApplication.companyId);
    return { ...jobApplication, company };
  });

  return { isPending, isError, data: jobApplications };
};

const HomePage = () => {
  const { isPending, isError, data } = useHomePageState();

  if (isError) return <PageContainer>page error</PageContainer>;

  if (isPending)
    return (
      <PageContainer>
        <LinearProgress />
      </PageContainer>
    );

  return (
    <PageContainer>
      <h1>Applications</h1>
      <Box component="ul" sx={{ p: 0 }}>
        {data.map((jobApplication: JobApplication) => (
          <JobApplicationCard jobApplication={jobApplication} key={`job-application-${jobApplication.id}`} />
        ))}
      </Box>
    </PageContainer>
  );
};

export default HomePage;
