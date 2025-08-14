'use client';

import AuthForm from '../features/auth/AuthForm';
import { User } from '@/types/userTypes/userTypes';
import { FormikHelpers } from 'formik';
import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import IButton from '../ui/IButton/IButton';
import { regUser } from '@/firebase/auth/regUser';
import { useRouter } from 'next/navigation';

const RegisterComponent = () => {
  const navigate = useRouter();

  const handleSubmit = async (
    values: User,
    { setSubmitting }: FormikHelpers<User>
  ) => {
    try {
      await regUser(values);
      navigate.push('/main');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginPage = () => {
    navigate.push('/login');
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
              btnText='Зареєструватись'
              title='Реєстрація'
              handleSubmit={handleSubmit}
            />

            <Stack spacing={1}>
              <Typography
                variant='body2'
                textAlign='center'
                color='text.secondary'
              >
                Вже є акаунт ?
              </Typography>
              <IButton
                label='Залогінитись'
                fullWidth
                onClick={handleLoginPage}
              />
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RegisterComponent;
