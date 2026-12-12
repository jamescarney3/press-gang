import { useState } from 'react';
import { type SubmitEventHandler } from 'react';
import {
  Alert,
  Avatar,
  Box,
  ButtonBase,
  Dialog,
  DialogTitle,
  FormControl,
  TextField,
  DialogContent,
  Button,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';

import { assertFile } from '~/utils/assertions';
import { useUploadImage, useUpdateRecruiter } from '~/services/queries';
import type { Recruiter } from '~/types';

import styles from '~/styles/components/recruiter-header.module.css';

const RecruiterHeader = (props: { recruiter: Recruiter }) => {
  const { recruiter } = props;

  const [avatarButtonHovered, setAvatarButtonHovered] = useState(false);
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false);
  const uploadImageMutation = useUploadImage();
  const updateRecruiterMutation = useUpdateRecruiter(recruiter.id);
  const [avatarUploadError, setAvatarUploadError] = useState('');

  const onSubmitAvatarUpload: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();

    try {
      const avatar = new FormData(e.currentTarget).get('avatar');
      assertFile(avatar);
      const avatarUpload = await uploadImageMutation.mutateAsync(avatar);
      await updateRecruiterMutation.mutateAsync({ avatarUploadId: avatarUpload.id });
    } catch (error) {
      setAvatarUploadError(error instanceof Error ? error.message : 'Unable to upload the recruiter avatar.');
    } finally {
      setAvatarDialogOpen(false);
    }
  };

  const avatarFallback = avatarButtonHovered ? '+' : String(recruiter.firstName).charAt(0);

  return (
    <Box className={styles.recruiterHeader}>
      <Box className={styles.title}>
        <ButtonBase
          onMouseEnter={() => setAvatarButtonHovered(true)}
          onMouseLeave={() => setAvatarButtonHovered(false)}
          onClick={() => {
            setAvatarDialogOpen(true);
            setAvatarUploadError('');
          }}
        >
          <Avatar
            className={styles.avatar}
            src={recruiter.avatarUrl ?? undefined}
            alt={`${recruiter.firstName} ${recruiter.lastName ?? ''} avatar`}
            slotProps={{ img: { crossOrigin: 'use-credentials' } }}
          >
            {avatarFallback}
          </Avatar>
        </ButtonBase>
        <h1 className={styles.name}>
          {recruiter.firstName} {recruiter.lastName}
        </h1>
      </Box>
      {avatarUploadError && (
        <Alert severity="error" variant="outlined">
          {avatarUploadError}
        </Alert>
      )}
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
      <Dialog open={avatarDialogOpen} onClose={() => setAvatarDialogOpen(false)}>
        <DialogTitle>Upload recruiter avatar</DialogTitle>
        <DialogContent>
          <form onSubmit={onSubmitAvatarUpload}>
            <FormControl>
              <TextField
                name="avatar"
                label="Recruiter avatar (JPEG, PNG, GIF, or WebP; max 10 MB)"
                type="file"
                margin="normal"
                slotProps={{
                  inputLabel: { shrink: true },
                  htmlInput: { accept: 'image/jpeg,image/png,image/gif,image/webp' },
                }}
              />
            </FormControl>
            <Button type="submit" variant="contained">
              Submit
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default RecruiterHeader;
