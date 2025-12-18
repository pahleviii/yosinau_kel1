import React, { useEffect, useState } from "react";
import "./AchievementPopup.css";

function AchievementPopup({ achievement, onClose }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation
    setTimeout(() => setIsVisible(true), 100);

    // Auto close after 5 seconds
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 300);
  };

  if (!achievement) return null;

  return (
    <div className={`achievement-popup ${isVisible ? "visible" : ""}`}>
      <div className="achievement-content">
        {/* Close Button */}
        <button className="achievement-close" onClick={handleClose}>
          ✕
        </button>

        {/* Confetti Effect */}
        <div className="confetti-container">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                backgroundColor: ["#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"][
                  Math.floor(Math.random() * 5)
                ],
              }}
            />
          ))}
        </div>

        {/* Achievement Header */}
        <div className="achievement-header">
          <div className="achievement-badge-glow">
            <div className="achievement-badge-icon">{achievement.icon}</div>
          </div>
          <h2 className="achievement-title">🎉 Achievement Unlocked!</h2>
        </div>

        {/* Achievement Details */}
        <div className="achievement-details">
          <h3 className="achievement-name">{achievement.title}</h3>
          <p className="achievement-description">{achievement.description}</p>
        </div>

        {/* Reward Info */}
        <div className="achievement-reward">
          <div className="reward-item">
            <span className="reward-icon">⭐</span>
            <span className="reward-text">+{achievement.points || 100} Poin</span>
          </div>
          {achievement.badge && (
            <div className="reward-item">
              <span className="reward-icon">🏆</span>
              <span className="reward-text">Badge Baru</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AchievementPopup;
