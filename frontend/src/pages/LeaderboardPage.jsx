import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import "./LeaderboardPage.css";

// Mock data leaderboard
const leaderboardData = {
  weekly: [
    { rank: 1, name: "Bima Prasetyo", points: 2850, avatar: "B", streak: 7, quizzes: 12, badge: "🏆" },
    { rank: 2, name: "Ayu Lestari", points: 2720, avatar: "A", streak: 6, quizzes: 11, badge: "🥈" },
    { rank: 3, name: "Citra Dewi", points: 2580, avatar: "C", streak: 5, quizzes: 10, badge: "🥉" },
    { rank: 4, name: "Dani Firmansyah", points: 2420, avatar: "D", streak: 4, quizzes: 9, badge: "🎖️" },
    { rank: 5, name: "Eka Putri", points: 2310, avatar: "E", streak: 6, quizzes: 8, badge: "⭐" },
    { rank: 6, name: "Farel Ahmad", points: 2180, avatar: "F", streak: 3, quizzes: 8, badge: "⭐" },
    { rank: 7, name: "Gita Permata", points: 2050, avatar: "G", streak: 5, quizzes: 7, badge: "⭐" },
    { rank: 8, name: "Hendra Wijaya", points: 1920, avatar: "H", streak: 2, quizzes: 7, badge: "⭐" },
    { rank: 9, name: "Indah Sari", points: 1850, avatar: "I", streak: 4, quizzes: 6, badge: "⭐" },
    { rank: 10, name: "Joko Susilo", points: 1720, avatar: "J", streak: 3, quizzes: 6, badge: "⭐" },
  ],
  monthly: [
    { rank: 1, name: "Ayu Lestari", points: 8950, avatar: "A", streak: 28, quizzes: 42, badge: "🏆" },
    { rank: 2, name: "Bima Prasetyo", points: 8720, avatar: "B", streak: 26, quizzes: 40, badge: "🥈" },
    { rank: 3, name: "Citra Dewi", points: 8340, avatar: "C", streak: 24, quizzes: 38, badge: "🥉" },
  ],
  allTime: [
    { rank: 1, name: "Bima Prasetyo", points: 45850, avatar: "B", streak: 120, quizzes: 198, badge: "🏆" },
    { rank: 2, name: "Ayu Lestari", points: 43920, avatar: "A", streak: 115, quizzes: 186, badge: "🥈" },
    { rank: 3, name: "Citra Dewi", points: 41580, avatar: "C", streak: 108, quizzes: 174, badge: "🥉" },
  ]
};

function LeaderboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("weekly");

  const currentData = leaderboardData[activeTab];
  const currentUser = { rank: 15, name: "Kamu", points: 1250, avatar: "K" };

  return (
    <div className="leaderboard-page">
      <MainNavbar />

      <div className="leaderboard-container">
        {/* Header */}
        <div className="leaderboard-header">
          <h1 className="leaderboard-title">🏆 Leaderboard</h1>
          <p className="leaderboard-subtitle">
            Kompetisi sehat dengan teman-teman sekelasmu!
          </p>
        </div>

        {/* Tabs */}
        <div className="leaderboard-tabs">
          <button
            className={`tab ${activeTab === "weekly" ? "active" : ""}`}
            onClick={() => setActiveTab("weekly")}
          >
            📅 Mingguan
          </button>
          <button
            className={`tab ${activeTab === "monthly" ? "active" : ""}`}
            onClick={() => setActiveTab("monthly")}
          >
            📆 Bulanan
          </button>
          <button
            className={`tab ${activeTab === "allTime" ? "active" : ""}`}
            onClick={() => setActiveTab("allTime")}
          >
            ⭐ Sepanjang Masa
          </button>
        </div>

        {/* Top 3 Podium */}
        <div className="podium">
          {/* 2nd Place */}
          <div className="podium-item rank-2">
            <div className="podium-badge">🥈</div>
            <div className="podium-avatar">{currentData[1].avatar}</div>
            <div className="podium-name">{currentData[1].name}</div>
            <div className="podium-points">{currentData[1].points.toLocaleString()} poin</div>
            <div className="podium-stand stand-2">2</div>
          </div>

          {/* 1st Place */}
          <div className="podium-item rank-1">
            <div className="podium-crown">👑</div>
            <div className="podium-badge">🏆</div>
            <div className="podium-avatar gold">{currentData[0].avatar}</div>
            <div className="podium-name">{currentData[0].name}</div>
            <div className="podium-points">{currentData[0].points.toLocaleString()} poin</div>
            <div className="podium-stand stand-1">1</div>
          </div>

          {/* 3rd Place */}
          <div className="podium-item rank-3">
            <div className="podium-badge">🥉</div>
            <div className="podium-avatar">{currentData[2].avatar}</div>
            <div className="podium-name">{currentData[2].name}</div>
            <div className="podium-points">{currentData[2].points.toLocaleString()} poin</div>
            <div className="podium-stand stand-3">3</div>
          </div>
        </div>

        {/* Current User Rank */}
        <div className="current-user-rank">
          <div className="user-rank-card">
            <div className="user-rank-number">#{currentUser.rank}</div>
            <div className="user-rank-avatar">{currentUser.avatar}</div>
            <div className="user-rank-info">
              <div className="user-rank-name">{currentUser.name}</div>
              <div className="user-rank-points">{currentUser.points.toLocaleString()} poin</div>
            </div>
            <button className="btn-boost" onClick={() => navigate("/materi")}>
              🚀 Tingkatkan Peringkat
            </button>
          </div>
        </div>

        {/* Leaderboard List */}
        <div className="leaderboard-list">
          <h2>📊 Daftar Peringkat</h2>
          <div className="list-container">
            {currentData.map((user) => (
              <div
                key={user.rank}
                className={`list-item ${user.rank <= 3 ? "top-3" : ""}`}
              >
                <div className="item-rank">
                  <span className="rank-number">#{user.rank}</span>
                  <span className="rank-badge">{user.badge}</span>
                </div>
                <div className="item-avatar">{user.avatar}</div>
                <div className="item-info">
                  <div className="item-name">{user.name}</div>
                  <div className="item-stats">
                    <span>🔥 {user.streak} hari streak</span>
                    <span>•</span>
                    <span>📝 {user.quizzes} kuis</span>
                  </div>
                </div>
                <div className="item-points">
                  <span className="points-value">{user.points.toLocaleString()}</span>
                  <span className="points-label">poin</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="leaderboard-info">
          <h3>💡 Cara Mendapatkan Poin</h3>
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">✅</div>
              <div className="info-text">
                <strong>Selesaikan Kuis</strong>
                <span>10 poin per jawaban benar</span>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📚</div>
              <div className="info-text">
                <strong>Baca Materi</strong>
                <span>25 poin per materi selesai</span>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📝</div>
              <div className="info-text">
                <strong>Upload Tugas</strong>
                <span>50 poin per tugas</span>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">🔥</div>
              <div className="info-text">
                <strong>Daily Streak</strong>
                <span>Bonus 5 poin/hari</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default LeaderboardPage;
