import { auth, db } from '@/firebase/client';
import { PollData } from '@/types/voteTypes.ts/voteTypes';
import { arrayUnion, doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export const usePollById = (id: string) => {
  const [poll, setPoll] = useState<PollData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState('');
  const [hasVoted, setHasVoted] = useState(false);
  const user = auth.currentUser;

  const navigate = useRouter();

  useEffect(() => {
    if (!id) return;
    const unsub = onSnapshot(doc(db, 'votes', id), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        const createdAt =
          data.createdAt && 'toDate' in data.createdAt
            ? data.createdAt.toDate().toISOString()
            : new Date().toISOString();

        setPoll({
          id: docSnap.id,
          ...data,
          createdAt,
        } as PollData);

        if (user && data.votedUsers?.includes(user.email)) {
          setHasVoted(true);
        } else {
          setHasVoted(false);
        }
      } else {
        navigate.push('/');
      }
      setLoading(false);
    });

    return () => unsub();
  }, [id, navigate, user]);

  const handleVote = async () => {
    if (!poll || !selectedOption) return;

    if (!user) {
      alert('Спочатку увійдіть у систему');
      return;
    }

    if (poll.votedUsers?.includes(user.email!)) {
      alert('Ви вже проголосували!');
      return;
    }

    const pollRef = doc(db, 'votes', poll.id);
    const updatedOptions = poll.options.map((opt) =>
      opt.id === selectedOption ? { ...opt, votes: opt.votes + 1 } : opt
    );

    await updateDoc(pollRef, {
      participantsCount: poll.participantsCount + 1,
      votedUsers: arrayUnion(user.email),
      options: updatedOptions,
    });

    alert('Ваш голос зараховано!');
    navigate.refresh();
  };

  return {
    poll,
    handleVote,
    loading,
    setSelectedOption,
    selectedOption,
    hasVoted,
  };
};
