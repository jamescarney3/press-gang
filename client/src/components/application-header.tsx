import { Avatar, Box, Card } from '@mui/material';

import ApplicationStatusChip from '~/components/application-status-chip';
import type { JobApplication } from '~/types';

import styles from '~/styles/components/application-header.module.css';

interface ApplicationHeaderProps {
  jobApplication: JobApplication;
}

const ApplicationHeader = (props: ApplicationHeaderProps) => {
  const { jobApplication } = props;
  const { recruiter } = jobApplication;

  return (
    <Card className={styles.applicationHeader}>
      <Box>
        <Box className={styles.companyHeading}>
          <Avatar
            className={styles.companyLogo}
            variant="square"
            src={jobApplication.company.logoUrl ?? undefined}
            alt={`${jobApplication.company.name} logo`}
            slotProps={{ img: { crossOrigin: 'use-credentials' } }}
          >
            {String(jobApplication.company.name).charAt(0)}
          </Avatar>
          <h1 className={styles.companyName}>
            <a href={jobApplication.company.websiteUrl} target="_blank">
              {jobApplication.company.name}
            </a>
          </h1>
        </Box>
        <h2 className={styles.roleTitle}>
          <a href={jobApplication.listingUrl} target="_blank">
            {jobApplication.roleTitle}
          </a>
        </h2>
        <div>Applied {jobApplication.appliedDate}</div>
      </Box>
      <Box className={styles.state}>
        <ApplicationStatusChip status={jobApplication.status} className={styles.status} />
        <div>
          {recruiter?.firstName} {recruiter?.lastName}
        </div>
      </Box>
    </Card>
  );
};

export default ApplicationHeader;
