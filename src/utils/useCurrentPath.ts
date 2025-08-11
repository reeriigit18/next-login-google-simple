import { useState, useEffect } from 'react';

const useCurrentPath = () => {
  const [selectedPath, setSelectedPath] = useState('');

  useEffect(() => {
    setSelectedPath(window.location.pathname); // Update path when the component mounts
  }, []);

  return selectedPath;
};

export default useCurrentPath;
