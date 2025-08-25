import React from 'react';
import { McqOption } from '../types';

interface MultipleChoiceInputProps {
  name: string;
  options: McqOption[];
  selectedValue: string;
  onChange: (value: string) => void;
}

const MultipleChoiceInput: React.FC<MultipleChoiceInputProps> = ({ name, options, selectedValue, onChange }) => {
  return (
    <fieldset>
      <legend className="sr-only">Multiple Choice Options</legend>
      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
              selectedValue === option.value
                ? 'bg-red-50 border-red-500 ring-2 ring-red-500'
                : 'bg-white border-gray-300 hover:bg-gray-50'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="h-4 w-4 text-red-600 border-gray-300 focus:ring-red-500"
            />
            <span className="ml-3 text-sm font-medium text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default MultipleChoiceInput;