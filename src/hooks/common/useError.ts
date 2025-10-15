import { useState } from 'react';

export const useError = () => {
  const [hasError, setHasError] = useState(false);
  return { hasError, setHasError };
};
