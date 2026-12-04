import { Card, CardActionArea, CardContent, Grid } from '@mui/material';
import { Link } from 'react-router-dom';

import ApplicationStatusChip from '~/components/application-status-chip';
import type { JobApplication } from '~/types';

interface JobApplicationCardProps {
  jobApplication: JobApplication;
}

const JobApplicationCard = (props: JobApplicationCardProps) => {
  const { jobApplication } = props;

  return (
    <Card component="li" sx={{ my: 2 }}>
      <CardActionArea
        component={Link}
        to={`/job-applications/${jobApplication.id}`}
        key={`application-${jobApplication.id}`}
      >
        <CardContent component={Grid} container sx={{ display: 'flex', alignItems: 'center' }}>
          <Grid size={5}>{jobApplication.company?.name}</Grid>
          <Grid size={3}>{jobApplication.roleTitle}</Grid>
          <Grid size={3}>
            {jobApplication.recruiter &&
              [jobApplication.recruiter.firstName, jobApplication.recruiter.lastName].join(' ')}
          </Grid>
          <Grid size={1}>
            <ApplicationStatusChip status={jobApplication.status} />
          </Grid>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default JobApplicationCard;
