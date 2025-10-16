import { useState, useEffect } from 'react';
import '../assets/styles.css';

function Welcome() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString());
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
  }, []);

  return (
    <div className="welcome-card">
      <h1 className="welcome-text">
        Welcome to CHARUSAT!<span>📚</span>
      </h1>
      <p className="time-text">It's {currentTime} (Local Time)</p>
      <span className="emoji">💙</span>
    </div>
  );
}

export default Welcome;
