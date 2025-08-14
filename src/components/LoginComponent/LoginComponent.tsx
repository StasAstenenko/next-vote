'use client';

import { loginUser } from '@/firebase/auth/loginUser';
import AuthForm from '../features/auth/AuthForm';
import { User } from '@/types/userTypes/userTypes';
import { FormikHelpers } from 'formik';
import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import IButton from '../ui/IButton/IButton';
import { useRouter } from 'next/navigation';

const LoginComponent = () => {
  const navigate = useRouter();

  const handleSubmit = async (
    values: User,
    { setSubmitting }: FormikHelpers<User>
  ) => {
    try {
      await loginUser(values);
      navigate.push('/main');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegPage = () => {
    navigate.push('/register');
  };

  return (
    <Box
      display='flex'
      alignItems='center'
      justifyContent='center'
      minHeight='100vh'
      bgcolor='background.default'
      px={2}
    >
      <Card
        sx={{
          maxWidth: 400,
          width: '100%',
          borderRadius: 3,
          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        }}
      >
        <CardContent>
          <Stack spacing={3}>
            <AuthForm
              btnText='Залогінитись'
              title='Логін'
              handleSubmit={handleSubmit}
            />

            <Stack spacing={1}>
              <Typography
                variant='body2'
                textAlign='center'
                color='text.secondary'
              >
                Ще немає акаунта?
              </Typography>
              <IButton
                label='Зареєструватись'
                fullWidth
                onClick={handleRegPage}
              />
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginComponent;
