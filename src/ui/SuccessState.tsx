import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface SuccessStateProps {
  title: string;
  message: string;
}

const SuccessState: React.FC<SuccessStateProps> = ({ title, message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-green-50 dark:bg-green-900/20 rounded-lg">
      <div className="mb-4 text-green-500 dark:text-green-400">
        <CheckCircle2 size={48} />
      </div>
      <h3 className="text-xl font-semibold text-green-700 dark:text-green-300 mb-2">{title}</h3>
      <p className="text-green-600 dark:text-green-400">{message}</p>
    </div>
  );
};

export default SuccessState;


















