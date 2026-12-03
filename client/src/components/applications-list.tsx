import { Box, Card, CardActionArea, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';

import ApplicationStatusChip from '~/components/application-status-chip';
import type { JobApplication, Company } from '~/types';

import styles from '~/styles/components/applications-list.module.css';

interface ApplicationsListProps {
  jobApplications: JobApplication[];
}

const renderApplication = (jobApplication: JobApplication & { company: Company }) => (
  <Card component="li" sx={{ my: 2 }} className={styles.applicationList}>
    <CardActionArea
      component={Link}
      to={`/job-applications/${jobApplication.id}`}
      key={`application-${jobApplication.id}`}
    >
      <CardContent className={styles.item}>
        <div>{jobApplication.company?.name}</div>
        <div>{jobApplication.roleTitle}</div>
        <div>
          {jobApplication.recruiter &&
            [jobApplication.recruiter.firstName, jobApplication.recruiter.lastName].join(' ')}
        </div>
        <div>
          <ApplicationStatusChip status={jobApplication.status} />
        </div>
      </CardContent>
    </CardActionArea>
  </Card>
);

const ApplicationsList = ({ jobApplications = [] }: ApplicationsListProps) => {
  return (
    <Box component="ul" sx={{ p: 0 }}>
      {jobApplications.map(renderApplication)}
    </Box>
  );
};

export default ApplicationsList;
