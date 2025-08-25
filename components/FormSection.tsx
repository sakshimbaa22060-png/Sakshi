import React from 'react';

interface FormSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ title, description, children }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transition-shadow hover:shadow-xl">
      <h2 className="text-lg font-semibold text-gray-700 mb-1">{title}</h2>
      {description && <p className="text-sm text-gray-500 mb-4">{description}</p>}
      <div>{children}</div>
    </div>
  );
};

export default FormSection;