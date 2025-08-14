import { User } from '@/types/userTypes/userTypes';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../client';

export const loginUser = async ({ email, password }: User) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential.user;
  } catch (error) {
    return error;
  }
};
