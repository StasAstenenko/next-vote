'use client';

import { auth } from '@/firebase/client';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useState } from 'react';

export const useUserEmail = () => {
  const [email, setEmail] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
      if (user && user.email) {
        setEmail(user.email ?? null);
      } else {
        setEmail(null);
      }
    });

    return () => unsubscribe();
  }, []);
  return email;
};
