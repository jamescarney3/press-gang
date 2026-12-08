import { Avatar, Box } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import type { Recruiter } from '~/types';

import styles from '~/styles/components/recruiter-header.module.css';

const RecruiterHeader = (props: { recruiter: Recruiter }) => {
  const { recruiter } = props;

  return (
    <Box className={styles.recruiterHeader}>
      <Box className={styles.title}>
        <Avatar
          className={styles.avatar}
          src={recruiter.avatarUrl ?? undefined}
          alt={`${recruiter.firstName} ${recruiter.lastName ?? ''} avatar`}
          slotProps={{ img: { crossOrigin: 'use-credentials' } }}
        >
          {recruiter.firstName?.charAt(0)}
        </Avatar>
        <h1 className={styles.name}>
          {recruiter.firstName} {recruiter.lastName}
        </h1>
      </Box>
      <Box className={styles.contact}>
        {recruiter.emailAddress && (
          <div className={styles.contactLine}>
            <EmailIcon fontSize="inherit" />
            <a href={`mailto:${recruiter.emailAddress}`}>{recruiter.emailAddress}</a>
          </div>
        )}
        {recruiter.linkedInUrl && (
          <div className={styles.contactLine}>
            <LinkedInIcon fontSize="inherit" />
            <a href={recruiter.linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        )}
        {recruiter.phoneNumber && (
          <div className={styles.contactLine}>
            <PhoneIcon fontSize="inherit" />
            <span>{recruiter.phoneNumber}</span>
          </div>
        )}
      </Box>
    </Box>
  );
};

export default RecruiterHeader;
