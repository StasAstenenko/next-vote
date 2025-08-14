'use client';

import { useUserEmail } from '@/hooks/getUserEmail';
import { AccountCircle } from '@mui/icons-material';
import { AppBar, Avatar, Box, Toolbar, Typography } from '@mui/material';
import IButton from '../ui/IButton/IButton';
import { logoutUser } from '@/firebase/auth/logOutUser';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const Header = () => {
  const email = useUserEmail();
  const navigate = useRouter();
  const username = email ? email.split('@')[0] : null;

  useEffect(() => {
    if (email === null) {
      navigate.replace('/');
    }
  }, [email, navigate]);

  const handleLogOut = async () => {
    await logoutUser();
    navigate.push('/');
  };

  const handleCreate = () => {
    navigate.push('/create');
  };

  return (
    <AppBar position='static' color='primary' sx={{ mb: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant='h6' component='div'>
          Опитування
        </Typography>
        <Box>
          <IButton label='Створити опитування' onClick={handleCreate} />
        </Box>

        {username && (
          <Box display='flex' alignItems='center' gap={3}>
            <Box display='flex' alignItems='center' gap={1}>
              <Avatar sx={{ bgcolor: 'secondary.main' }}>
                <AccountCircle />
              </Avatar>
              <Typography variant='subtitle1' sx={{ fontWeight: 500 }}>
                {username}
              </Typography>
            </Box>
            <IButton label='Вихід' onClick={handleLogOut} />
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
