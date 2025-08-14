'use client';

import React from 'react';
import { TextField, TextFieldProps } from '@mui/material';

const IInput = (props: TextFieldProps) => {
  return (
    <TextField
      variant='outlined'
      fullWidth
      {...props}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
        '& .MuiInputLabel-root': {
          fontWeight: 500,
        },
      }}
    />
  );
};

export default IInput;
