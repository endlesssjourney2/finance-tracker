import { useState } from "react";

const useRetry = (refetch: () => Promise<unknown>) => {
  const [isRetry, setIsRetry] = useState(false);

  const handleRefetch = async () => {
    if (isRetry) return;

    setIsRetry(true);

    try {
      await refetch();
    } finally {
      setIsRetry(false);
    }
  };

  return { isRetry, handleRefetch };
};

export default useRetry;
