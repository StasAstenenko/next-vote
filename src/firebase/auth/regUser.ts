import { User } from '@/types/userTypes/userTypes';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../client';

export const regUser = async ({ email, password }: User) => {
  try {
    const userCredentials = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await setDoc(doc(db, 'users', userCredentials.user.uid), {
      email,
      createdAt: Date.now(),
    });

    return userCredentials.user;
  } catch (error) {
    return error;
  }
};
