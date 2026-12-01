import { useNavigate } from 'react-router-dom';
import type { SubmitEventHandler } from 'react';
import { Button, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

import { useCreateJobApplication, useGetRecruiters } from '~/services/queries';
import { serializeFormData } from '~/utils/form-data';
import PageContainer from '~/components/page-container';
import type { JobApplication, Recruiter } from '~/types';

const JobApplicationsNew = () => {
  const navigate = useNavigate();

  const { isPending: recruitersPending, isError: recruitersError, data: recruiters = [] } = useGetRecruiters();

  const createJobApplicationMutation = useCreateJobApplication({
    onSuccess: (jobApplication: JobApplication) => {
      navigate(['/job-applications', jobApplication.id].join('/'));
    },
  });

  const submitJobApplicationForm: SubmitEventHandler = (e) => {
    e.preventDefault();
    const jobApplicationData = serializeFormData(new FormData(e.target));
    createJobApplicationMutation.mutate(jobApplicationData as Record<string, unknown>);
  };

  return (
    <PageContainer>
      <h1>Create Job Application</h1>
      <form onSubmit={submitJobApplicationForm}>
        <TextField name="companyAttributes[name]" label="Company name" autoComplete="off" margin="normal" />
        <TextField name="roleTitle" label="Role title" autoComplete="off" margin="normal" />
        <TextField name="listingUrl" label="Listing URL" autoComplete="off" margin="normal" />
        <TextField
          name="companyAttributes[websiteUrl]"
          label="Company website URL"
          autoComplete="off"
          margin="normal"
        />
        <FormControl>
          <InputLabel>Recruiter</InputLabel>
          <Select name="recruiterId" disabled={recruitersPending && recruitersError} defaultValue="">
            {recruiters.map((recruiter: Recruiter) => (
              <MenuItem key={`recruiter-option-${recruiter.id}`} value={recruiter.id}>
                {recruiter.firstName} {recruiter.lastName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button type="submit" variant="contained" color="primary" size="large" sx={{ mt: 4 }}>
          Create job application
        </Button>
      </form>
    </PageContainer>
  );
};

export default JobApplicationsNew;
