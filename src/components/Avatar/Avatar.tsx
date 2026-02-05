import React from 'react';

interface AvatarProps {
  name: string;
}

const Avatar: React.FC<AvatarProps> = ({ name }) => {
  // Generate random background color class
  const backgroundClasses = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-indigo-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-gray-500',
    'bg-orange-500',
    'bg-teal-500',
  ];
  const randomBackgroundClass = backgroundClasses[Math.floor(Math.random() * backgroundClasses.length)];

  // Generate random text color class
  const textClasses = [
    'text-red-900',
    'text-blue-900',
    'text-green-900',
    'text-yellow-900',
    'text-indigo-900',
    'text-purple-900',
    'text-pink-900',
    'text-gray-900',
    'text-orange-900',
    'text-teal-900',
  ];
  const randomTextClass = textClasses[Math.floor(Math.random() * textClasses.length)];

  // Get initials from the name
  const initials = name.split(' ').map(word => word[0]).join('').toUpperCase();

  return (
    <div className={`w-8 h-8 flex items-center justify-center rounded-full ${randomBackgroundClass} ${randomTextClass}`}>
      <span className="text-lg font-bold">{initials}</span>
    </div>
  );
};

export default Avatar;
