import { useState, type SubmitEvent } from 'react';
import { Button, Stack, TextField } from '@mui/material';

interface QuestionSearchFormProps {
  initialSearch: string;
  onSearch: (search: string) => void;
}

const QuestionSearchForm = ({ initialSearch, onSearch }: QuestionSearchFormProps) => {
  const [searchInput, setSearchInput] = useState(initialSearch);
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextSearch = searchInput.trim();
    onSearch(nextSearch);
    setSearchInput(nextSearch);
  };

  return (
    <form aria-label="Search questions" onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2}>
        <TextField
          label="Search questions"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          fullWidth
        />
        <Button type="submit" variant="contained">
          Search
        </Button>
      </Stack>
    </form>
  );
};

export default QuestionSearchForm;
