import { Link } from 'react-router-dom';
import { Card, CardActionArea, CardContent, Grid } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';

import type { Recruiter } from '~/types';

// TODO: this is always a li at the outermost level, maybe this is a list item and not
// a "card"; evaluate this
const RecruiterCard = (props: { recruiter: Recruiter }) => {
  const { recruiter } = props;

  return (
    <Card key={recruiter.id} component="li">
      <CardActionArea component={Link} to={`/recruiters/${recruiter.id}`}>
        <CardContent component={Grid} container>
          <Grid size={8}>
            {recruiter.firstName} {recruiter.lastName}
          </Grid>
          <Grid size={4} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {recruiter.emailAddress && (
              <>
                <EmailIcon fontSize="inherit" />
                <span>{recruiter.emailAddress}</span>
              </>
            )}
          </Grid>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default RecruiterCard;
