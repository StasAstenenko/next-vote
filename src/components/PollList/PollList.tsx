'use client';

import { Box, Typography } from '@mui/material';
import PollCard from '../PollCard/PollCard';
import { Poll } from '@/types/voteTypes.ts/voteTypes';

interface PollListProps {
  polls: Poll[];
}

const PollList = ({ polls }: PollListProps) => {
  if (polls.length === 0) {
    return <Typography>Немає доступних опитувань</Typography>;
  }

  return (
    <Box>
      {polls.map((poll) => (
        <PollCard key={poll.id} poll={poll} />
      ))}
    </Box>
  );
};

export default PollList;
