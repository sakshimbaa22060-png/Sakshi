import React from 'react';

interface TextInputProps {
  id: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
}

const TextInput: React.FC<TextInputProps> = ({ id, value, onChange, placeholder }) => {
  return (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      rows={4}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
      placeholder={placeholder || 'Type your answer here...'}
    />
  );
};

export default TextInput;