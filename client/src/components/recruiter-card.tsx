import { Link } from 'react-router-dom';
import { Card, CardActionArea, CardContent } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';

import type { Recruiter } from '~/types';

import styles from '~/styles/components/recruiter-card.module.css';

const RecruiterCard = (props: { recruiter: Recruiter }) => {
  const { recruiter } = props;

  return (
    <Card key={recruiter.id} sx={{ my: 2 }}>
      <CardActionArea component={Link} to={`/recruiters/${recruiter.id}`}>
        <CardContent className={styles.content}>
          <div className={styles.name}>
            {recruiter.firstName} {recruiter.lastName}
          </div>
          {recruiter.emailAddress && (
            <div className={styles.email}>
              <EmailIcon fontSize="inherit" />
              <span>{recruiter.emailAddress}</span>
            </div>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default RecruiterCard;
