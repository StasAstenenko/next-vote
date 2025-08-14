'use client';

import { Poll } from '@/types/voteTypes.ts/voteTypes';
import { Box, Card, CardContent, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import IButton from '../ui/IButton/IButton';
import { now } from '@/constants/dateConstants';

interface PollCardProps {
  poll: Poll;
}

const PollCard = ({ poll }: PollCardProps) => {
  const navigate = useRouter();
  const end = dayjs(poll.endDate);
  const handleGoToPoll = () => {
    navigate.push(`/${[poll.id]}`);
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display='flex' justifyContent='space-between' alignItems='center'>
          <Typography variant='h6'>{poll.title}</Typography>
          <Typography variant='body2' color='text.secondary' sx={{ mb: 1 }}>
            {poll.description}
          </Typography>
          <Typography variant='caption' color='text.secondary'>
            Створено: {dayjs(poll.createdAt).format('DD.MM.YYYY')}
          </Typography>
          <Typography variant='caption' color='text.secondary' sx={{ ml: 2 }}>
            Учасників: {poll.participantsCount}
          </Typography>
          <Box>
            {end.isAfter(now) && (
              <IButton
                label='Перейти до голосування'
                variant='contained'
                onClick={handleGoToPoll}
              />
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PollCard;
