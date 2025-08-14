'use client';

import PublicPollCard from '@/components/PollCard/PublicPollCard/PublicPollCard';
import IButton from '@/components/ui/IButton/IButton';
import { useVotes } from '@/hooks/getVotes';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

const PublicPollsList = () => {
  const { filteredVotes, loading } = useVotes({});
  const navigate = useRouter();

  const handleRegister = () => {
    navigate.push('/register');
  };

  return (
    <>
      <Box maxWidth={600} mx='auto' p={2}>
        <Box display='flex' gap={2} mb={3}>
          <Typography variant='h4' mb={2} textAlign='center'>
            Доступні опитування
          </Typography>
          <IButton label='Зареєструватись' onClick={handleRegister} />
        </Box>

        {loading ? (
          <Box
            display='flex'
            justifyContent='center'
            alignItems='center'
            height='60vh'
          >
            <CircularProgress />
          </Box>
        ) : (
          filteredVotes.map((poll) => (
            <PublicPollCard key={poll.id} poll={poll} />
          ))
        )}
      </Box>
    </>
  );
};

export default PublicPollsList;
