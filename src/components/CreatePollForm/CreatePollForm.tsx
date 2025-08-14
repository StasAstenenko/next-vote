'use client';

import { Add } from '@mui/icons-material';
import { Box, Stack, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import PollOptionInput from '../PollOptionInput/PollOptionInput';
import IInput from '../ui/IInput/IInput';
import { useState } from 'react';
import { Dayjs } from 'dayjs';
import { Errors, PollOption } from '@/types/voteTypes.ts/voteTypes';
import { validatePollForm } from '@/constants/validationConstants';
import IButton from '../ui/IButton/IButton';
import { addVote } from '@/services/addVote';
import { useRouter } from 'next/navigation';

const CreatePollForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState<PollOption[]>([]);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const navigate = useRouter();

  const addOption = () => {
    setOptions((prev) => [...prev, { id: Date.now(), value: '' }]);
  };

  const removeOption = (id: number) => {
    setOptions((prev) => prev.filter((o) => o.id !== id));
  };

  const updateOption = (id: number, value: string) => {
    setOptions((prev) => prev.map((o) => (o.id === id ? { ...o, value } : o)));
  };

  const handleSubmit = async () => {
    if (!validatePollForm(title, description, options, endDate, setErrors))
      return;

    const pollData = {
      title,
      description,
      options: options.map((o) => o.value.trim()),
      endDate: endDate?.toISOString(),
    };

    await addVote(pollData);

    navigate.push('/main');
  };

  return (
    <Box
      maxWidth={600}
      mx='auto'
      p={2}
      display='flex'
      flexDirection='column'
      gap={2}
    >
      <Typography variant='h5'>Створити опитування</Typography>

      <IInput
        label='Назва опитування'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
      />

      <IInput
        label='Опис'
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        multiline
        rows={3}
      />

      <Typography variant='subtitle1' mt={2}>
        Варіанти (мінімум 2)
      </Typography>

      <Stack spacing={1}>
        {options.map((opt, idx) => (
          <PollOptionInput
            key={opt.id}
            value={opt.value}
            onChange={(val) => updateOption(opt.id, val)}
            onRemove={() => removeOption(opt.id)}
            disableRemove={options.length <= 2}
            error={errors.options?.[idx]}
          />
        ))}
      </Stack>

      <IButton
        label='Додати варіант'
        startIcon={<Add />}
        onClick={addOption}
        sx={{ alignSelf: 'flex-start', mt: 1 }}
      />

      <DatePicker
        label='Дата завершення'
        value={endDate}
        onChange={(newValue) => setEndDate(newValue)}
        slotProps={{
          textField: {
            fullWidth: true,
            error: errors.endDate,
            helperText: errors.endDate ? 'Оберіть дату завершення' : '',
          },
        }}
      />

      <IButton
        label='Створити опитування'
        variant='contained'
        color='primary'
        onClick={handleSubmit}
      />
    </Box>
  );
};

export default CreatePollForm;
