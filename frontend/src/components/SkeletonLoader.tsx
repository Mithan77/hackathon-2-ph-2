import React from 'react';

interface SkeletonLoaderProps {
  type?: 'text' | 'avatar' | 'button' | 'image' | 'card';
  width?: string | number;
  height?: string | number;
  count?: number;
  className?: string;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  type = 'text',
  width,
  height,
  count = 1,
  className = ''
}) => {
  const getSkeletonClass = () => {
    let baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded-md ';

    switch (type) {
      case 'avatar':
        baseClasses += 'rounded-full ';
        break;
      case 'button':
        baseClasses += 'rounded-md ';
        break;
      case 'image':
        baseClasses += 'rounded ';
        break;
      case 'card':
        baseClasses += 'rounded-xl ';
        break;
      default:
        baseClasses += 'rounded ';
    }

    return baseClasses + className;
  };

  const getDimensions = () => {
    if (width || height) {
      return { width, height };
    }

    switch (type) {
      case 'text':
        return { width: '100%', height: '1rem' };
      case 'avatar':
        return { width: '3rem', height: '3rem' };
      case 'button':
        return { width: '6rem', height: '2.5rem' };
      case 'image':
        return { width: '100%', height: '12rem' };
      case 'card':
        return { width: '20rem', height: '12rem' };
      default:
        return { width: '100%', height: '1rem' };
    }
  };

  const skeletons = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={getSkeletonClass()}
      style={getDimensions()}
    />
  ));

  return <>{skeletons}</>;
};

export default SkeletonLoader;