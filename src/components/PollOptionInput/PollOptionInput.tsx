import { Box, IconButton } from '@mui/material';
import IInput from '../ui/IInput/IInput';
import { Remove } from '@mui/icons-material';

interface PollOptionInputProps {
  value: string;
  onChange: (val: string) => void;
  onRemove?: () => void;
  disableRemove?: boolean;
  error?: boolean;
}

const PollOptionInput = ({
  value,
  onChange,
  onRemove,
  disableRemove,
  error,
}: PollOptionInputProps) => {
  return (
    <Box display='flex' alignItems='center' gap={1}>
      <IInput
        label='Варіант'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
      />
      {onRemove && (
        <IconButton onClick={onRemove} disabled={disableRemove}>
          <Remove />
        </IconButton>
      )}
    </Box>
  );
};

export default PollOptionInput;
