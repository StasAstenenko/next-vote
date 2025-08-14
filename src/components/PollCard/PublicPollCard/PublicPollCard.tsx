import { Poll } from '@/types/voteTypes.ts/voteTypes';
import { Card, CardContent, Typography } from '@mui/material';
import dayjs from 'dayjs';

interface PublicPollCardProps {
  poll: Poll;
}

const PublicPollCard = ({ poll }: PublicPollCardProps) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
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
        <Typography variant='body2' color='primary' sx={{ mt: 1 }}>
          Для голосування необхідно увійти
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PublicPollCard;
