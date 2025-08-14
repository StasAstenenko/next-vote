import { auth, db } from '@/firebase/client';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

interface AddVote {
  title: string;
  description: string;
  options: string[];
  endDate: string | undefined;
}

export const addVote = async ({
  description,
  endDate,
  options,
  title,
}: AddVote) => {
  try {
    const user = auth.currentUser;
    const formattedOptions = options.map((opt) => ({
      id: crypto.randomUUID(),
      text: opt,
      votes: 0,
    }));
    await addDoc(collection(db, 'votes'), {
      title,
      description,
      options: formattedOptions,
      endDate,
      author: user?.email,
      participantsCount: 0,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    return error;
  }
};
