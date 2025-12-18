import React, { useState, useEffect } from "react";
import "./DailyStreakTracker.css";

function DailyStreakTracker({ currentStreak = 7, longestStreak = 12 }) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  // Generate last 7 days
  const getLast7Days = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Mock: anggap user aktif di semua hari streak
      const isActive = i < currentStreak;
      
      days.push({
        day: date.toLocaleDateString("id-ID", { weekday: "short" }),
        date: date.getDate(),
        isActive: isActive,
        isToday: i === 0,
      });
    }
    
    return days;
  };

  const days = getLast7Days();

  return (
    <div className="streak-tracker">
      {/* Header */}
      <div className="streak-header">
        <div className="streak-icon">🔥</div>
        <div className="streak-info">
          <h3 className="streak-title">Daily Streak</h3>
          <p className="streak-subtitle">Belajar setiap hari!</p>
        </div>
      </div>

      {/* Current Streak */}
      <div className="streak-current">
        <div className={`streak-number ${isAnimating ? "animate" : ""}`}>
          {currentStreak}
        </div>
        <div className="streak-label">Hari Berturut-turut</div>
      </div>

      {/* Days Grid */}
      <div className="streak-days">
        {days.map((day, index) => (
          <div
            key={index}
            className={`streak-day ${day.isActive ? "active" : ""} ${
              day.isToday ? "today" : ""
            }`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="day-name">{day.day}</div>
            <div className="day-circle">
              {day.isActive ? (
                <span className="day-icon">✓</span>
              ) : (
                <span className="day-date">{day.date}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="streak-stats">
        <div className="stat-item">
          <div className="stat-icon">🏆</div>
          <div className="stat-content">
            <div className="stat-value">{longestStreak}</div>
            <div className="stat-label">Streak Terpanjang</div>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">{currentStreak * 10}</div>
            <div className="stat-label">Bonus Poin</div>
          </div>
        </div>
      </div>

      {/* Motivation */}
      <div className="streak-motivation">
        {currentStreak >= 7 ? (
          <p>🎉 Luar biasa! Kamu sudah belajar {currentStreak} hari berturut-turut!</p>
        ) : currentStreak >= 3 ? (
          <p>💪 Hebat! Jaga streak-mu terus!</p>
        ) : (
          <p>🚀 Ayo mulai streak belajar harianmu!</p>
        )}
      </div>
    </div>
  );
}

export default DailyStreakTracker;
