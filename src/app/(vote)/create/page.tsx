'use client';

import CreatePollForm from '@/components/CreatePollForm/CreatePollForm';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export const CreatePage = () => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <CreatePollForm />
    </LocalizationProvider>
  );
};

export default CreatePage;
