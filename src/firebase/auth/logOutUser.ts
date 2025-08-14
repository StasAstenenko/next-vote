import { signOut } from 'firebase/auth';
import { auth } from '../client';

export const logoutUser = async () => {
  try {
    return await signOut(auth);
  } catch (error) {
    return error;
  }
};
