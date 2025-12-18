import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import AchievementPopup from "../components/AchievementPopup"; // ✅ IMPORT
import RewardAnimation from "../components/RewardAnimation"; // ✅ IMPORT
import { EmptyState } from "../components/ErrorStates";
import "./QuizResultPage.css";
import { useProgress } from "../context/ProgressContext"; // ✅ TAMBAH INI

function QuizResultPage() {
  const { getQuizProgress } = useProgress(); // ✅ TAMBAH INI
  const navigate = useNavigate();
  const location = useLocation();
  
  // ✅ STATE UNTUK ANIMATIONS
  const [showAchievement, setShowAchievement] = useState(false);
  const [showReward, setShowReward] = useState(false);

  const {
    score,
    totalQuestions,
    correctAnswers,
    timeSpent,
    lessonId,
    answers,
  } = location.state || {};

  if (!location.state || totalQuestions === undefined) {
    return (
      <>
        <MainNavbar />
        <EmptyState
          icon="❓"
          title="Data Kuis Tidak Ditemukan"
          description="Sepertinya Anda belum mengerjakan kuis. Silakan kerjakan kuis terlebih dahulu."
          actionLabel="🎯 Ke Halaman Materi"
          onAction={() => navigate("/materi")}
        />
        <Footer />
      </>
    );
  }

  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  // Determine grade
  let grade, gradeColor, message, badge;
  if (percentage >= 90) {
    grade = "A";
    gradeColor = "#10b981";
    message = "Luar Biasa! 🌟";
    badge = "🏆";
  } else if (percentage >= 80) {
    grade = "B";
    gradeColor = "#3b82f6";
    message = "Bagus Sekali! 👏";
    badge = "🥈";
  } else if (percentage >= 70) {
    grade = "C";
    gradeColor = "#f59e0b";
    message = "Cukup Baik! 👍";
    badge = "🥉";
  } else if (percentage >= 60) {
    grade = "D";
    gradeColor = "#f97316";
    message = "Perlu Belajar Lagi! 💪";
    badge = "📚";
  } else {
    grade = "E";
    gradeColor = "#ef4444";
    message = "Jangan Menyerah! 🔥";
    badge = "💡";
  }

  const pointsEarned = correctAnswers * 10;

  // ✅ TRIGGER ANIMATIONS SAAT MOUNT
  useEffect(() => {
    // Show reward animation first
    setTimeout(() => {
      setShowReward(true);
    }, 500);

    // Show achievement if score >= 80
    if (percentage >= 80) {
      setTimeout(() => {
        setShowAchievement(true);
      }, 3000);
    }
  }, [percentage]);

  // ✅ MOCK ACHIEVEMENT DATA
  const achievement = {
    icon: "🏆",
    title: "Quiz Master",
    description: `Menyelesaikan kuis dengan nilai ${percentage}%!`,
    points: pointsEarned,
    badge: percentage >= 90,
  };

  return (
    <div className="quiz-result-page">
      <MainNavbar />

      <div className="result-container">
        {/* Header */}
        <div className="result-header">
          <div className="result-badge-large">{badge}</div>
          <h1 className="result-title">{message}</h1>
          <p className="result-subtitle">Kamu telah menyelesaikan kuis ini</p>
        </div>

        {/* Score Card */}
        <div className="result-score-card">
          <div className="score-circle" style={{ borderColor: gradeColor }}>
            <div className="score-percentage" style={{ color: gradeColor }}>
              {percentage}%
            </div>
            <div className="score-grade" style={{ color: gradeColor }}>
              Grade {grade}
            </div>
          </div>

          <div className="score-stats">
            <div className="stat-item">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <div className="stat-value">{correctAnswers}</div>
                <div className="stat-label">Jawaban Benar</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">❌</div>
              <div className="stat-content">
                <div className="stat-value">
                  {totalQuestions - correctAnswers}
                </div>
                <div className="stat-label">Jawaban Salah</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">⏱️</div>
              <div className="stat-content">
                <div className="stat-value">{timeSpent || "0:00"}</div>
                <div className="stat-label">Waktu</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">⭐</div>
              <div className="stat-content">
                <div className="stat-value">{pointsEarned}</div>
                <div className="stat-label">Poin</div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Badge (only if >= 80) */}
        {percentage >= 80 && (
          <div className="result-achievement">
            <div className="achievement-icon">🎖️</div>
            <div className="achievement-content">
              <h3>Achievement Unlocked!</h3>
              <p>Quiz Master - Selesaikan kuis dengan nilai ≥ 80%</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="result-actions">
          <button
            className="btn-review"
            onClick={() => navigate(`/materi/${lessonId}`)}
          >
            📖 Review Materi
          </button>
          <button
            className="btn-retry"
            onClick={() =>
              navigate(`/materi/quiz/${lessonId}`, { replace: true })
            }
          >
            🔄 Ulangi Kuis
          </button>
          <button
            className="btn-leaderboard"
            onClick={() => navigate("/leaderboard")}
          >
            🏆 Lihat Leaderboard
          </button>
          <button className="btn-next" onClick={() => navigate("/materi")}>
            ➡️ Materi Selanjutnya
          </button>
        </div>
      </div>

      <Footer />

      {/* ✅ RENDER ANIMATIONS */}
      {showReward && (
        <RewardAnimation
          points={pointsEarned}
          type="points"
          onComplete={() => setShowReward(false)}
        />
      )}

      {showAchievement && (
        <AchievementPopup
          achievement={achievement}
          onClose={() => setShowAchievement(false)}
        />
      )}
    </div>
  );
}

export default QuizResultPage;
