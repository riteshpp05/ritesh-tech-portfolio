export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;

  // Fast loading sequence without complex random delays
  const interval = setInterval(() => {
    percent += 5;
    if (percent >= 100) {
      percent = 100;
      clearInterval(interval);
    }
    setLoading(percent);
  }, 30);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      const finishInterval = setInterval(() => {
        if (percent < 100) {
          percent += 2;
          setLoading(percent);
        } else {
          resolve(100);
          clearInterval(finishInterval);
        }
      }, 5);
    });
  }

  return { loaded, percent, clear };
};
