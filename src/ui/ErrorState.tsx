import React from 'react';
import { XCircle } from 'lucide-react';

interface ErrorStateProps {
  title: string;
  message: string;
}

const ErrorState: React.FC<ErrorStateProps> = ({ title, message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-red-50 dark:bg-red-900/20 rounded-lg">
      <div className="mb-4 text-red-500 dark:text-red-400">
        <XCircle size={48} />
      </div>
      <h3 className="text-xl font-semibold text-red-700 dark:text-red-300 mb-2">{title}</h3>
      <p className="text-red-600 dark:text-red-400">{message}</p>
    </div>
  );
};

export default ErrorState;


















