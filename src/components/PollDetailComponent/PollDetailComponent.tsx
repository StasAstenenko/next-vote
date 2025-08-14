'use client';

import {
  Box,
  CircularProgress,
  FormControlLabel,
  LinearProgress,
  Paper,
  Radio,
  RadioGroup,
  Typography,
} from '@mui/material';
import { useParams } from 'next/navigation';
import IButton from '../ui/IButton/IButton';
import { usePollById } from '@/hooks/getPollById';
import dayjs from 'dayjs';

const PollDetailComponent = () => {
  const { id } = useParams();
  const {
    handleVote,
    loading,
    poll,
    setSelectedOption,
    selectedOption,
    hasVoted,
  } = usePollById(id as string);

  if (loading)
    return (
      <Box
        display='flex'
        justifyContent='center'
        alignItems='center'
        height='60vh'
      >
        <CircularProgress />
      </Box>
    );

  if (!poll) return null;

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 650,
        mx: 'auto',
        p: 4,
        borderRadius: 3,
        backgroundColor: '#fafafa',
      }}
    >
      <Typography variant='h4' fontWeight='bold' gutterBottom>
        {poll.title}
      </Typography>

      <Typography variant='body1' sx={{ mb: 2, color: 'text.secondary' }}>
        {poll.description}
      </Typography>

      <Box display='flex' flexWrap='wrap' gap={2} mb={3}>
        <Typography variant='caption' color='text.secondary'>
          📅 Створено: {dayjs(poll.createdAt).format('DD.MM.YYYY')}
        </Typography>
        <Typography variant='caption' color='text.secondary'>
          👥 Учасників: {poll.participantsCount}
        </Typography>
      </Box>

      {!hasVoted ? (
        <>
          <RadioGroup
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            {poll.options.map((opt) => (
              <FormControlLabel
                key={opt.id}
                value={opt.id}
                control={<Radio color='primary' />}
                label={
                  <Typography variant='body1' sx={{ fontWeight: 500 }}>
                    {opt.text}
                  </Typography>
                }
                sx={{
                  mb: 1,
                  '& .MuiFormControlLabel-label': { color: 'text.primary' },
                  borderRadius: 2,
                  px: 1,
                  transition: 'background-color 0.2s',
                  '&:hover': {
                    backgroundColor: 'rgba(25, 118, 210, 0.08)',
                  },
                }}
              />
            ))}
          </RadioGroup>

          <IButton
            label='✅ Проголосувати'
            variant='contained'
            onClick={handleVote}
            disabled={!selectedOption}
            sx={{
              mt: 2,
              py: 1.2,
              fontSize: '1rem',
              borderRadius: 2,
              fontWeight: 'bold',
            }}
          />
        </>
      ) : (
        <>
          {poll.options.map((opt) => {
            const percent =
              poll.participantsCount > 0
                ? ((opt.votes / poll.participantsCount) * 100).toFixed(1)
                : 0;

            return (
              <Box key={opt.id} sx={{ mb: 3 }}>
                <Box display='flex' justifyContent='space-between' mb={0.5}>
                  <Typography variant='body1' fontWeight='500'>
                    {opt.text}
                  </Typography>
                  <Typography variant='body2' color='text.secondary'>
                    {percent}%
                  </Typography>
                </Box>

                <LinearProgress
                  variant='determinate'
                  value={Number(percent)}
                  sx={{
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 6,
                      background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
                      transition: 'width 0.5s ease-in-out',
                    },
                  }}
                />
              </Box>
            );
          })}
        </>
      )}
    </Paper>
  );
};

export default PollDetailComponent;
