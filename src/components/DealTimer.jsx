import { useState, useEffect } from 'react';

const DealTimer = () => {
  // Set deal end time to 24 hours from now
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset timer when it reaches zero
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (value) => String(value).padStart(2, '0');

  return (
    <div className="deal-timer">
      <span style={{ fontSize: '14px', color: '#565959' }}>Ends in:</span>
      <div className="timer-block">{formatTime(timeLeft.hours)}</div>
      <span className="timer-separator">:</span>
      <div className="timer-block">{formatTime(timeLeft.minutes)}</div>
      <span className="timer-separator">:</span>
      <div className="timer-block">{formatTime(timeLeft.seconds)}</div>
    </div>
  );
};

export default DealTimer;
