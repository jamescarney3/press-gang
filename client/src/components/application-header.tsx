import { useState } from 'react';
import { type SubmitEventHandler } from 'react';
import {
  Avatar,
  Box,
  Card,
  ButtonBase,
  Dialog,
  DialogTitle,
  FormControl,
  TextField,
  DialogContent,
  Button,
} from '@mui/material';

import { useUploadImage, useUpdateCompany } from '~/services/queries';
import { assertFile } from '~/utils/assertions';
import ApplicationStatusChip from '~/components/application-status-chip';
import type { JobApplication } from '~/types';

import styles from '~/styles/components/application-header.module.css';

interface ApplicationHeaderProps {
  jobApplication: JobApplication;
}

const ApplicationHeader = (props: ApplicationHeaderProps) => {
  const { jobApplication } = props;
  const { recruiter } = jobApplication;

  const [avatarButtonHovered, setAvatarButtonHovered] = useState(false);
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false);
  const uploadImageMutation = useUploadImage();
  const updateCompanyMutation = useUpdateCompany(jobApplication.company.id);

  const onSubmitAvatarUpload: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();

    try {
      const logo = new FormData(e.currentTarget).get('logo');
      assertFile(logo);
      const logoUpload = await uploadImageMutation.mutateAsync(logo);
      await updateCompanyMutation.mutateAsync({ logoUploadId: logoUpload.id });
    } catch (error) {
      console.log(error);
    } finally {
      setAvatarDialogOpen(false);
    }
  };

  const avatarFallback = avatarButtonHovered ? '+' : String(jobApplication.company.name).charAt(0);

  return (
    <Card className={styles.applicationHeader}>
      <Box>
        <Box className={styles.companyHeading}>
          <ButtonBase
            onMouseEnter={() => setAvatarButtonHovered(true)}
            onMouseLeave={() => setAvatarButtonHovered(false)}
            onClick={() => setAvatarDialogOpen(true)}
          >
            <Avatar
              className={styles.companyLogo}
              variant="square"
              src={jobApplication.company.logoUrl ?? undefined}
              alt={`${jobApplication.company.name} logo`}
              slotProps={{ img: { crossOrigin: 'use-credentials' } }}
            >
              {avatarFallback}
            </Avatar>
          </ButtonBase>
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
      <Dialog open={avatarDialogOpen} onClose={() => setAvatarDialogOpen(false)}>
        <DialogTitle>Upload company avatar</DialogTitle>
        <DialogContent>
          <form onSubmit={onSubmitAvatarUpload}>
            <FormControl>
              <TextField
                name="logo"
                label="Company logo (JPEG, PNG, GIF, or WebP; max 10 MB)"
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
    </Card>
  );
};

export default ApplicationHeader;
