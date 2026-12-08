import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SubmitEventHandler } from 'react';
import { Alert, Button, TextField } from '@mui/material';

import { useCreateRecruiter, useUploadImage } from '~/services/queries';
import PageContainer from '~/components/page-container';
import type { Recruiter } from '~/types';

const RecruitersNewPage = () => {
  const navigate = useNavigate();
  const [avatarUploadId, setAvatarUploadId] = useState<number>();
  const [uploadError, setUploadError] = useState<string>();
  const uploadImageMutation = useUploadImage();

  const createRecruiterMutation = useCreateRecruiter({
    onSuccess: (recruiter: Recruiter) => {
      navigate(['/recruiters', recruiter.id].join('/'));
    },
  });

  const submitRecruiterForm: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setUploadError(undefined);
    const formData = new FormData(e.currentTarget);
    const avatar = formData.get('avatar');
    const avatarFile = avatar instanceof File && avatar.size > 0 ? avatar : undefined;

    let uploadId = avatarFile ? avatarUploadId : undefined;
    if (avatarFile && !uploadId) {
      try {
        uploadId = (await uploadImageMutation.mutateAsync(avatarFile)).id;
        setAvatarUploadId(uploadId);
      } catch (error) {
        setUploadError(error instanceof Error ? error.message : 'Unable to upload the recruiter avatar.');
        return;
      }
    }

    createRecruiterMutation.mutate({
      recruiter: {
        firstName: String(formData.get('firstName') ?? ''),
        lastName: String(formData.get('lastName') ?? ''),
        emailAddress: String(formData.get('emailAddress') ?? ''),
        phoneNumber: String(formData.get('phoneNumber') ?? ''),
        linkedInUrl: String(formData.get('linkedInUrl') ?? ''),
      },
      avatarUploadId: uploadId,
    });
  };

  return (
    <PageContainer>
      <h1>Create Recruiter</h1>
      <form onSubmit={submitRecruiterForm}>
        <TextField name="firstName" label="First name" autoComplete="given-name" margin="normal" required />
        <TextField name="lastName" label="Last name" autoComplete="family-name" margin="normal" />
        <TextField
          name="emailAddress"
          label="Email address"
          type="email"
          autoComplete="email"
          margin="normal"
        />
        <TextField name="phoneNumber" label="Phone number" type="tel" autoComplete="tel" margin="normal" />
        <TextField name="linkedInUrl" label="LinkedIn URL" type="url" autoComplete="url" margin="normal" />
        <TextField
          name="avatar"
          label="Avatar"
          type="file"
          margin="normal"
          onChange={() => {
            setAvatarUploadId(undefined);
            setUploadError(undefined);
          }}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { accept: 'image/jpeg,image/png,image/gif,image/webp' },
          }}
        />
        {(uploadError || createRecruiterMutation.isError) && (
          <Alert severity="error">
            {uploadError ??
              (createRecruiterMutation.error instanceof Error
                ? createRecruiterMutation.error.message
                : 'Unable to create the recruiter.')}
          </Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          sx={{ mt: 4 }}
          disabled={createRecruiterMutation.isPending || uploadImageMutation.isPending}
        >
          Create recruiter
        </Button>
      </form>
    </PageContainer>
  );
};

export default RecruitersNewPage;
