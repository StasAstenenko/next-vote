import { ChangeEvent, useState } from 'react';
import IInput from '../ui/IInput/IInput';

interface SearchBarProps {
  onSearch: (value: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };
  return (
    <IInput
      label='Пошук опитувань'
      value={searchTerm}
      onChange={handleSearch}
    />
  );
};

export default SearchBar;
