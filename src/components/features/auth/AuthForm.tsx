'use client';

import React from 'react';
import { Box, TextField, Typography } from '@mui/material';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import IButton from '@/components/ui/IButton/IButton';
import { User } from '@/types/userTypes/userTypes';
import { validationSchema } from '@/constants/validationConstants';
import { initialValues } from '@/constants/initialValuesConst';

interface AuthFormProps {
  title: string;
  btnText: string;
  handleSubmit: (
    values: User,
    helpers: FormikHelpers<User>
  ) => Promise<void> | void;
}

const AuthForm = ({ btnText, title, handleSubmit }: AuthFormProps) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, isValid }) => (
        <Form>
          <Box
            display='flex'
            flexDirection='column'
            gap={2}
            width={300}
            mx='auto'
          >
            <Typography variant='h5' fontWeight={600} textAlign='center'>
              {title}
            </Typography>

            {/* Email */}
            <Field as={TextField} label='Email' name='email' fullWidth />
            <ErrorMessage
              name='email'
              render={(msg) => (
                <Typography variant='caption' color='error'>
                  {msg}
                </Typography>
              )}
            />

            {/* Password */}
            <Field
              as={TextField}
              label='Пароль'
              name='password'
              type='password'
              fullWidth
            />
            <ErrorMessage
              name='password'
              render={(msg) => (
                <Typography variant='caption' color='error'>
                  {msg}
                </Typography>
              )}
            />

            <IButton
              type='submit'
              label={btnText}
              fullWidth
              disabled={!isValid || isSubmitting}
            />
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default AuthForm;
