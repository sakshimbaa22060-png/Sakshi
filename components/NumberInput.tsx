import React from 'react';

interface NumberInputProps {
  id: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

const NumberInput: React.FC<NumberInputProps> = ({ id, value, onChange, placeholder }) => {
  return (
    <input
      type="number"
      id={id}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
      placeholder={placeholder || 'Enter a number...'}
    />
  );
};

export default NumberInput;