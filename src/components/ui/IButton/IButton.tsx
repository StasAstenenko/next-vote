'use client';

import { Button, ButtonProps, Typography } from '@mui/material';

interface IButtonProps extends ButtonProps {
  label?: string;
}

const IButton = ({ label, ...props }: IButtonProps) => {
  return (
    <Button variant='contained' color='primary' {...props}>
      <Typography variant='button' sx={{ fontWeight: 600 }}>
        {label}
      </Typography>
    </Button>
  );
};

export default IButton;
