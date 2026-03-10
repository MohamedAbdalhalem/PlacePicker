import { useEffect, useState } from 'react';

export default function ProgressBar({ timer }) {
  const [remainingTime, setRemainingTime] = useState(timer);

  useEffect(() => {
    const timerId = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);

    return () => clearInterval(timerId);
  }, []);

  const progressPercentage = (remainingTime / timer) * 100;

  return (
    <div className="progress-container">
      <div 
        className="progress-bar" 
        style={{ width: `${progressPercentage}%` }}
      />
    </div>
  );
}
