import type { ReactNode } from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import type { JobApplication } from '~/types';

interface ApplicationStatusSelectProps {
  value?: string | number;
  onChange?: (value: JobApplication['status']) => void;
  children?: ReactNode;
}

const ApplicationStatusSelect = ({ onChange, value }: ApplicationStatusSelectProps) => {
  console.log(value);
  return (
    <form>
      <FormControl sx={{ minWidth: 240, mt: 2 }}>
        <InputLabel id="application-status-label">Status</InputLabel>
        <Select
          labelId="application-status-label"
          label="Status"
          value={value}
          onChange={(e) => onChange?.(e.target.value as JobApplication['status'])}
        >
          <MenuItem value="">Update status</MenuItem>
          <MenuItem value="applied">applied</MenuItem>
          <MenuItem value="in_progress">in progress</MenuItem>
          <MenuItem value="stale">stale</MenuItem>
          <MenuItem value="rejected">rejected</MenuItem>
          <MenuItem value="offered">offered</MenuItem>
          <MenuItem value="declined">declined</MenuItem>
        </Select>
      </FormControl>
    </form>
  );
};

export default ApplicationStatusSelect;
