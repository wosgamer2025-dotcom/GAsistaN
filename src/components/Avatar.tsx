import React from 'react';

interface AvatarProps {
  name: string;
  imageUrl?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ name, imageUrl }) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-500 text-white font-bold text-xl">
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="w-full h-full rounded-full" />
      ) : (
        initials
      )}
    </div>
  );
};


















