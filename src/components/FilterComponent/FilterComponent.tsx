import { filters } from '@/types/filterTypes/filterTypes';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';

interface FilterComponentProps {
  filter: filters;
  onChangeFilter: (_: unknown, newFilter: filters) => void;
}

const FilterComponent = ({ filter, onChangeFilter }: FilterComponentProps) => {
  return (
    <ToggleButtonGroup
      value={filter}
      exclusive
      onChange={onChangeFilter}
      sx={{ mt: 2 }}
    >
      <ToggleButton value='all'>Всі</ToggleButton>
      <ToggleButton value='active'>Активні</ToggleButton>
      <ToggleButton value='finished'>Завершені</ToggleButton>
    </ToggleButtonGroup>
  );
};

export default FilterComponent;
