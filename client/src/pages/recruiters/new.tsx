import { useNavigate } from 'react-router-dom';
import type { SubmitEventHandler } from 'react';
import { Button, TextField } from '@mui/material';

import { useCreateRecruiter } from '~/services/queries';
import { serializeFormData } from '~/utils/form-data';
import PageContainer from '~/components/page-container';
import type { Recruiter } from '~/types';

const RecruitersNewPage = () => {
  const navigate = useNavigate();

  const createRecruiterMutation = useCreateRecruiter({
    onSuccess: (recruiter: Recruiter) => {
      navigate(['/recruiters', recruiter.id].join('/'));
    },
  });

  const submitRecruiterForm: SubmitEventHandler = (e) => {
    e.preventDefault();
    const formData = serializeFormData(new FormData(e.target));
    const recruiterData = {
      firstName: String(formData.firstName ?? ''),
      lastName: String(formData.lastName ?? ''),
      emailAddress: String(formData.emailAddress ?? ''),
      phoneNumber: String(formData.phoneNumber ?? ''),
      linkedInUrl: String(formData.linkedInUrl ?? ''),
    };
    createRecruiterMutation.mutate(recruiterData);
  };

  return (
    <PageContainer>
      <h1>Create Recruiter</h1>
      <form onSubmit={submitRecruiterForm}>
        <TextField
          name="firstName"
          label="First name"
          autoComplete="given-name"
          margin="normal"
          required
        />
        <TextField name="lastName" label="Last name" autoComplete="family-name" margin="normal" />
        <TextField
          name="emailAddress"
          label="Email address"
          type="email"
          autoComplete="email"
          margin="normal"
        />
        <TextField
          name="phoneNumber"
          label="Phone number"
          type="tel"
          autoComplete="tel"
          margin="normal"
        />
        <TextField
          name="linkedInUrl"
          label="LinkedIn URL"
          type="url"
          autoComplete="url"
          margin="normal"
        />

        <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 4 }}>
          Create recruiter
        </Button>
      </form>
    </PageContainer>
  );
};

export default RecruitersNewPage;
