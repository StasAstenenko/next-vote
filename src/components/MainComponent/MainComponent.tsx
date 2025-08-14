'use client';

import { Box, CircularProgress } from '@mui/material';
import Header from '../layout/Header';
import { useVotes } from '@/hooks/getVotes';
import PollList from '../PollList/PollList';
import { useState } from 'react';
import SearchBar from '../SearchBar/SearchBar';
import FilterComponent from '../FilterComponent/FilterComponent';
import { filters } from '@/types/filterTypes/filterTypes';
import IButton from '../ui/IButton/IButton';
import { exportPollsToCSV } from '@/utils/exportPollsToCSV';

const MainComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<filters>('all');
  const { votes, loading, filteredVotes } = useVotes({ filter, searchTerm });

  const changeFilter = (_: unknown, newFilter: filters) => {
    setFilter(newFilter);
  };

  return (
    <>
      <Header />
      <Box
        display='flex'
        gap={2}
        justifyContent='center'
        alignItems='center'
        maxWidth={600}
        mx='auto'
        p={2}
        flexWrap='wrap'
      >
        <SearchBar onSearch={setSearchTerm} />
        <FilterComponent filter={filter} onChangeFilter={changeFilter} />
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
        <>
          <Box display='flex' justifyContent='flex-end' p={2}>
            <IButton
              label='Ексортувати дані'
              variant='outlined'
              onClick={() => exportPollsToCSV(votes)}
            />
          </Box>
          <PollList polls={filteredVotes} />
        </>
      )}
    </>
  );
};

export default MainComponent;
