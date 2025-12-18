import React, { useState } from "react";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import AchievementPopup from "../components/AchievementPopup";
import DailyStreakTracker from "../components/DailyStreakTracker";
import RewardAnimation from "../components/RewardAnimation";
import "./TestAnimationsPage.css";

function TestAnimationsPage() {
  const [showAchievement, setShowAchievement] = useState(false);
  const [showReward, setShowReward] = useState(false);
  const [rewardType, setRewardType] = useState("points");

  // Mock achievement data
  const mockAchievement = {
    icon: "🏆",
    title: "Quiz Master",
    description: "Selesaikan 10 kuis dengan nilai sempurna",
    points: 500,
    badge: true,
  };

  const handleShowAchievement = () => {
    setShowAchievement(true);
  };

  const handleShowReward = (type) => {
    setRewardType(type);
    setShowReward(true);
  };

  return (
    <>
      <MainNavbar />

      <div className="test-page">
        <div className="test-container">
          <h1 className="test-title">🎮 Test Animations & Components</h1>
          <p className="test-subtitle">
            Klik tombol di bawah untuk testing berbagai animasi dan komponen
          </p>

          {/* Achievement Popup Test */}
          <div className="test-section">
            <h2 className="section-title">1️⃣ Achievement Popup</h2>
            <p className="section-desc">
              Popup yang muncul saat user mendapat achievement baru
            </p>
            <button className="test-btn primary" onClick={handleShowAchievement}>
              🏆 Show Achievement Popup
            </button>
          </div>

          {/* Daily Streak Tracker Test */}
          <div className="test-section">
            <h2 className="section-title">2️⃣ Daily Streak Tracker</h2>
            <p className="section-desc">
              Tracker untuk melihat streak belajar harian user
            </p>
            <div className="streak-demo">
              <DailyStreakTracker currentStreak={7} longestStreak={12} />
            </div>
          </div>

          {/* Reward Animation Test */}
          <div className="test-section">
            <h2 className="section-title">3️⃣ Reward Animations</h2>
            <p className="section-desc">
              Animasi yang muncul saat user mendapat reward
            </p>
            <div className="reward-buttons">
              <button
                className="test-btn success"
                onClick={() => handleShowReward("points")}
              >
                ⭐ +100 Points
              </button>
              <button
                className="test-btn warning"
                onClick={() => handleShowReward("badge")}
              >
                🏆 New Badge
              </button>
              <button
                className="test-btn info"
                onClick={() => handleShowReward("level")}
              >
                🎯 Level Up
              </button>
              <button
                className="test-btn danger"
                onClick={() => handleShowReward("streak")}
              >
                🔥 7 Day Streak
              </button>
            </div>
          </div>

          {/* Usage Guide */}
          <div className="test-section">
            <h2 className="section-title">📖 Cara Pakai di Component</h2>
            <div className="code-example">
              <pre>{`// 1. Achievement Popup
import AchievementPopup from "../components/AchievementPopup";

const [showAchievement, setShowAchievement] = useState(false);

const achievement = {
  icon: "🏆",
  title: "Quiz Master",
  description: "Selesaikan 10 kuis dengan nilai sempurna",
  points: 500,
  badge: true,
};

{showAchievement && (
  <AchievementPopup
    achievement={achievement}
    onClose={() => setShowAchievement(false)}
  />
)}

// 2. Daily Streak Tracker
import DailyStreakTracker from "../components/DailyStreakTracker";

<DailyStreakTracker 
  currentStreak={7} 
  longestStreak={12} 
/>

// 3. Reward Animation
import RewardAnimation from "../components/RewardAnimation";

const [showReward, setShowReward] = useState(false);

{showReward && (
  <RewardAnimation
    points={100}
    type="points" // points | badge | level | streak
    onComplete={() => setShowReward(false)}
  />
)}`}</pre>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Render Animations */}
      {showAchievement && (
        <AchievementPopup
          achievement={mockAchievement}
          onClose={() => setShowAchievement(false)}
        />
      )}

      {showReward && (
        <RewardAnimation
          points={100}
          type={rewardType}
          onComplete={() => setShowReward(false)}
        />
      )}
    </>
  );
}

export default TestAnimationsPage;
