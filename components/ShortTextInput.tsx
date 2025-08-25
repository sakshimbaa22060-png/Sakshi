import React from 'react';

interface ShortTextInputProps {
  id: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

const ShortTextInput: React.FC<ShortTextInputProps> = ({ id, value, onChange, placeholder }) => {
  return (
    <input
      type="text"
      id={id}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
      placeholder={placeholder || 'Type your answer here...'}
    />
  );
};

export default ShortTextInput;