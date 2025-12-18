import React, { useEffect, useState } from "react";
import "./RewardAnimation.css";

function RewardAnimation({ points = 100, type = "points", onComplete }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    // Auto hide after animation
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) {
        setTimeout(() => onComplete(), 300);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const getIcon = () => {
    switch (type) {
      case "points":
        return "⭐";
      case "badge":
        return "🏆";
      case "level":
        return "🎯";
      case "streak":
        return "🔥";
      default:
        return "⭐";
    }
  };

  const getText = () => {
    switch (type) {
      case "points":
        return `+${points} Poin`;
      case "badge":
        return "Badge Baru!";
      case "level":
        return `Level Up!`;
      case "streak":
        return `${points} Day Streak!`;
      default:
        return `+${points}`;
    }
  };

  return (
    <div className={`reward-animation ${isVisible ? "visible" : ""}`}>
      {/* Stars burst */}
      <div className="stars-container">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              transform: `rotate(${i * 45}deg)`,
            }}
          >
            ⭐
          </div>
        ))}
      </div>

      {/* Main reward */}
      <div className="reward-main">
        <div className="reward-icon">{getIcon()}</div>
        <div className="reward-text">{getText()}</div>
      </div>

      {/* Particles */}
      <div className="particles-container">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${50 + Math.cos((i * Math.PI * 2) / 12) * 30}%`,
              top: `${50 + Math.sin((i * Math.PI * 2) / 12) * 30}%`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default RewardAnimation;
