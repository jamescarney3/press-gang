import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SubmitEventHandler } from 'react';
import { Alert, Button, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

import { useCreateJobApplication, useGetRecruiters, useUploadImage } from '~/services/queries';
import PageContainer from '~/components/page-container';
import type { JobApplication, Recruiter } from '~/types';

const JobApplicationsNew = () => {
  const navigate = useNavigate();
  const [logoUploadId, setLogoUploadId] = useState<number>();
  const [uploadError, setUploadError] = useState<string>();

  const { isPending: recruitersPending, isError: recruitersError, data: recruiters = [] } = useGetRecruiters();
  const uploadImageMutation = useUploadImage();

  const createJobApplicationMutation = useCreateJobApplication({
    onSuccess: (jobApplication: JobApplication) => {
      navigate(['/job-applications', jobApplication.id].join('/'));
    },
  });

  const submitJobApplicationForm: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setUploadError(undefined);
    const formData = new FormData(e.currentTarget);
    const recruiterId = String(formData.get('recruiterId') ?? '');
    const logo = formData.get('logo');
    const logoFile = logo instanceof File && logo.size > 0 ? logo : undefined;

    let uploadId = logoFile ? logoUploadId : undefined;
    if (logoFile && !uploadId) {
      try {
        uploadId = (await uploadImageMutation.mutateAsync(logoFile)).id;
        setLogoUploadId(uploadId);
      } catch (error) {
        setUploadError(error instanceof Error ? error.message : 'Unable to upload the company logo.');
        return;
      }
    }

    createJobApplicationMutation.mutate({
      jobApplication: {
        roleTitle: String(formData.get('roleTitle') ?? ''),
        listingUrl: String(formData.get('listingUrl') ?? ''),
        ...(recruiterId ? { recruiterId: Number(recruiterId) } : {}),
        companyAttributes: {
          name: String(formData.get('companyName') ?? ''),
          websiteUrl: String(formData.get('websiteUrl') ?? ''),
        },
      },
      logoUploadId: uploadId,
    });
  };

  return (
    <PageContainer>
      <h1>Create Job Application</h1>
      <form onSubmit={submitJobApplicationForm}>
        <TextField name="companyName" label="Company name" autoComplete="off" margin="normal" />
        <TextField name="roleTitle" label="Role title" autoComplete="off" margin="normal" />
        <TextField name="listingUrl" label="Listing URL" autoComplete="off" margin="normal" />
        <TextField name="websiteUrl" label="Company website URL" autoComplete="off" margin="normal" />
        <FormControl margin="normal">
          <InputLabel>Recruiter</InputLabel>
          <Select name="recruiterId" disabled={recruitersPending && recruitersError} defaultValue="">
            {recruiters.map((recruiter: Recruiter) => (
              <MenuItem key={`recruiter-option-${recruiter.id}`} value={recruiter.id}>
                {recruiter.firstName} {recruiter.lastName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          name="logo"
          label="Company logo (JPEG, PNG, GIF, or WebP; max 10 MB)"
          type="file"
          margin="normal"
          onChange={() => {
            setLogoUploadId(undefined);
            setUploadError(undefined);
          }}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { accept: 'image/jpeg,image/png,image/gif,image/webp' },
          }}
        />
        {(uploadError || createJobApplicationMutation.isError) && (
          <Alert severity="error">
            {uploadError ??
              (createJobApplicationMutation.error instanceof Error
                ? createJobApplicationMutation.error.message
                : 'Unable to create the job application.')}
          </Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          sx={{ mt: 4 }}
          disabled={createJobApplicationMutation.isPending || uploadImageMutation.isPending}
        >
          Create job application
        </Button>
      </form>
    </PageContainer>
  );
};

export default JobApplicationsNew;
