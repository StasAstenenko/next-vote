'use client';

import { useEffect, useMemo, useState } from 'react';
import { db } from '@/firebase/client';
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
} from 'firebase/firestore';
import { Poll } from '@/types/voteTypes.ts/voteTypes';
import dayjs from 'dayjs';
import { now } from '@/constants/dateConstants';
import { filters } from '@/types/filterTypes/filterTypes';

interface UseVotesParams {
  searchTerm?: string;
  filter?: filters;
}

export const useVotes = ({ filter, searchTerm }: UseVotesParams) => {
  const [votes, setVotes] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'votes'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const votesData = snapshot.docs.map((doc) => {
        const data = doc.data();
        const createdAt =
          (data.createdAt as Timestamp)?.toDate().toISOString() ??
          new Date().toISOString();

        const endDate =
          typeof data.endDate === 'string'
            ? data.endDate
            : (data.endDate as Timestamp | undefined)
                ?.toDate?.()
                .toISOString?.() ?? null;

        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          participantsCount: data.participantsCount ?? 0,
          endDate,
          createdAt,
        };
      });
      setVotes(votesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredVotes = useMemo(() => {
    let result = votes;

    if (searchTerm) {
      result = result.filter((poll) =>
        poll.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filter) {
      result = result.filter((poll) => {
        if (!poll.endDate) return true;
        const end = dayjs(poll.endDate);
        if (!end.isValid()) return true;

        if (filter === 'active') return end.isAfter(now);
        if (filter === 'finished') return end.isBefore(now);
        return true;
      });
    }

    return result;
  }, [votes, searchTerm, filter]);

  return { votes, loading, filteredVotes };
};
