import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import { useProgress } from "../context/ProgressContext";
import "./QuizListPage.css";

/* ==================== SAMPLE DATA ==================== */

const MOCK_QUIZZES = [
  {
    id: "q1",
    title: "Kuis Kata Benda",
    category: "Tata Bahasa",
    level: "Mudah",
    totalQuestions: 10,
    duration: 15,
    description: "Uji pemahamanmu tentang kata benda",
    icon: "📝",
    isCompleted: true,
    lastScore: 90,
    attempts: 2,
    bestScore: 90,
    lastAttempt: "2025-12-10 14:30",
  },
  {
    id: "q2",
    title: "Kuis Kata Kerja",
    category: "Tata Bahasa",
    level: "Mudah",
    totalQuestions: 12,
    duration: 15,
    description: "Latihan mengenali kata kerja dalam kalimat",
    icon: "🏃",
    isCompleted: true,
    lastScore: 85,
    attempts: 1,
    bestScore: 85,
    lastAttempt: "2025-12-09 16:20",
  },
  {
    id: "q3",
    title: "Kuis Kalimat Aktif & Pasif",
    category: "Tata Bahasa",
    level: "Sedang",
    totalQuestions: 15,
    duration: 20,
    description: "Bedakan kalimat aktif dan pasif",
    icon: "🔄",
    isCompleted: true,
    lastScore: 78,
    attempts: 3,
    bestScore: 82,
    lastAttempt: "2025-12-11 10:15",
  },
  {
    id: "q4",
    title: "Kuis Membaca Pemahaman",
    category: "Membaca",
    level: "Sedang",
    totalQuestions: 10,
    duration: 25,
    description: "Memahami isi bacaan dengan baik",
    icon: "📖",
    isCompleted: false,
    attempts: 0,
  },
  {
    id: "q5",
    title: "Kuis Ejaan dan Tanda Baca",
    category: "Menulis",
    level: "Sulit",
    totalQuestions: 20,
    duration: 30,
    description: "Penguasaan ejaan dan tanda baca yang tepat",
    icon: "✍️",
    isCompleted: false,
    attempts: 0,
  },
  {
    id: "q6",
    title: "Kuis Menulis Paragraf",
    category: "Menulis",
    level: "Sedang",
    totalQuestions: 8,
    duration: 20,
    description: "Menyusun paragraf yang baik dan benar",
    icon: "📄",
    isCompleted: true,
    lastScore: 92,
    attempts: 1,
    bestScore: 92,
    lastAttempt: "2025-12-08 13:45",
  },
  {
    id: "q7",
    title: "Kuis Sinonim dan Antonim",
    category: "Kosakata",
    level: "Mudah",
    totalQuestions: 15,
    duration: 18,
    description: "Mengenal persamaan dan lawan kata",
    icon: "🔤",
    isCompleted: false,
    attempts: 0,
  },
  {
    id: "q8",
    title: "Kuis Puisi dan Majas",
    category: "Sastra",
    level: "Sulit",
    totalQuestions: 12,
    duration: 25,
    description: "Memahami unsur puisi dan majas",
    icon: "📜",
    isCompleted: false,
    attempts: 0,
  },
];

/* ==================== MAIN COMPONENT ==================== */

function QuizListPage() {
  const navigate = useNavigate();
  const { getQuizProgress } = useProgress();

  const [quizzes, setQuizzes] = useState([]);
  const [filteredQuizzes, setFilteredQuizzes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("Semua");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [activeTab, setActiveTab] = useState("available"); // available or completed

  // Load mock data
  useEffect(() => {
    setQuizzes(MOCK_QUIZZES);
    setFilteredQuizzes(MOCK_QUIZZES.filter((q) => !q.isCompleted));
  }, []);

  // Filter logic
  useEffect(() => {
    let result = [...quizzes];

    // Filter by tab (available or completed)
    if (activeTab === "available") {
      result = result.filter((quiz) => !quiz.isCompleted);
    } else {
      result = result.filter((quiz) => quiz.isCompleted);
    }

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (quiz) =>
          quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          quiz.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "Semua") {
      result = result.filter((quiz) => quiz.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel !== "Semua") {
      result = result.filter((quiz) => quiz.level === selectedLevel);
    }

    setFilteredQuizzes(result);
  }, [searchTerm, selectedCategory, selectedLevel, quizzes, activeTab]);

  const getLevelColor = (level) => {
    switch (level) {
      case "Mudah":
        return "level-easy";
      case "Sedang":
        return "level-medium";
      case "Sulit":
        return "level-hard";
      default:
        return "";
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return "#10b981";
    if (score >= 70) return "#f59e0b";
    return "#ef4444";
  };

  // Calculate stats
  const completedQuizzes = quizzes.filter((q) => q.isCompleted);
  const availableQuizzes = quizzes.filter((q) => !q.isCompleted);
  const averageScore = completedQuizzes.length > 0
    ? Math.round(
        completedQuizzes.reduce((sum, q) => sum + q.lastScore, 0) / completedQuizzes.length
      )
    : 0;
  const totalAttempts = quizzes.reduce((sum, q) => sum + q.attempts, 0);

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("Semua");
    setSelectedLevel("Semua");
  };

  return (
    <>
      <MainNavbar />

      <div className="quiz-list-page">
        <div className="quiz-container">
          {/* Header */}
          <div className="quiz-header">
            <div className="quiz-header-content">
              <h1 className="quiz-page-title">📝 Daftar Kuis</h1>
              <p className="quiz-page-subtitle">
                Latih kemampuanmu dengan berbagai kuis menarik
              </p>
            </div>

            {/* Stats Cards */}
            <div className="quiz-stats-grid">
              <div className="stat-card-mini">
                <div className="stat-icon-mini">📚</div>
                <div className="stat-content-mini">
                  <div className="stat-value-mini">{quizzes.length}</div>
                  <div className="stat-label-mini">Total Kuis</div>
                </div>
              </div>

              <div className="stat-card-mini">
                <div className="stat-icon-mini">✅</div>
                <div className="stat-content-mini">
                  <div className="stat-value-mini">{completedQuizzes.length}</div>
                  <div className="stat-label-mini">Selesai</div>
                </div>
              </div>

              <div className="stat-card-mini">
                <div className="stat-icon-mini">🎯</div>
                <div className="stat-content-mini">
                  <div className="stat-value-mini">{averageScore}%</div>
                  <div className="stat-label-mini">Rata-rata Skor</div>
                </div>
              </div>

              <div className="stat-card-mini">
                <div className="stat-icon-mini">🔄</div>
                <div className="stat-content-mini">
                  <div className="stat-value-mini">{totalAttempts}</div>
                  <div className="stat-label-mini">Total Attempts</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="quiz-tabs">
              <button
                className={`tab-button ${activeTab === "available" ? "active" : ""}`}
                onClick={() => setActiveTab("available")}
              >
                📋 Available ({availableQuizzes.length})
              </button>
              <button
                className={`tab-button ${activeTab === "completed" ? "active" : ""}`}
                onClick={() => setActiveTab("completed")}
              >
                ✅ Completed ({completedQuizzes.length})
              </button>
            </div>

            {/* Filters */}
            <div className="quiz-filters">
              <div className="filter-search">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Cari kuis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="filter-selects">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="Semua">Semua Kategori</option>
                  <option value="Tata Bahasa">Tata Bahasa</option>
                  <option value="Membaca">Membaca</option>
                  <option value="Menulis">Menulis</option>
                  <option value="Kosakata">Kosakata</option>
                  <option value="Sastra">Sastra</option>
                </select>

                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  <option value="Semua">Semua Level</option>
                  <option value="Mudah">Mudah</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Sulit">Sulit</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quiz Grid */}
          <div className="quiz-main">
            {filteredQuizzes.length > 0 ? (
              <div className="quiz-grid">
                {filteredQuizzes.map((quiz) => (
                  <div key={quiz.id} className="quiz-card">
                    <div className="quiz-card-icon">{quiz.icon}</div>

                    <span className="quiz-category">{quiz.category}</span>

                    <h3 className="quiz-card-title">{quiz.title}</h3>
                    <p className="quiz-card-description">{quiz.description}</p>

                    <div className="quiz-card-meta">
                      <span className="meta-item">
                        📝 {quiz.totalQuestions} soal
                      </span>
                      <span className="meta-item">⏱️ {quiz.duration} menit</span>
                      <span className={`quiz-level ${getLevelColor(quiz.level)}`}>
                        ⚡ {quiz.level}
                      </span>
                    </div>

                    {/* Progress Info for Completed Quizzes */}
                    {quiz.isCompleted && (
                      <div className="quiz-progress-info">
                        <div>
                          <strong>Last Score:</strong>{" "}
                          <span style={{ color: getScoreColor(quiz.lastScore), fontWeight: 700 }}>
                            {quiz.lastScore}%
                          </span>
                        </div>
                        <div>
                          <strong>Best:</strong>{" "}
                          <span style={{ color: getScoreColor(quiz.bestScore), fontWeight: 700 }}>
                            {quiz.bestScore}%
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Attempts Info */}
                    {quiz.isCompleted && (
                      <div className="quiz-attempts">
                        <span>🔄 {quiz.attempts} attempt{quiz.attempts > 1 ? "s" : ""}</span>
                        <span className="last-attempt">
                          🕐 {new Date(quiz.lastAttempt).toLocaleDateString("id-ID")}
                        </span>
                      </div>
                    )}

                    {/* Action Button */}
                    <button
                      className="btn-start-quiz"
                      onClick={() => navigate(`/quiz/${quiz.id}`)}
                    >
                      {quiz.isCompleted ? "🔄 Ulangi Kuis" : "▶️ Mulai Kuis"}
                    </button>

                    {/* Score History Link for Completed Quizzes */}
                    {quiz.isCompleted && quiz.attempts > 1 && (
                      <button
                        className="btn-view-history"
                        onClick={() => navigate(`/quiz/${quiz.id}/history`)}
                      >
                        📊 Lihat Riwayat Skor
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>Tidak ada kuis ditemukan</h3>
                <p>
                  {activeTab === "available"
                    ? "Tidak ada kuis tersedia yang sesuai dengan filter Anda."
                    : "Kamu belum menyelesaikan kuis apapun."}
                </p>
                <button className="btn-reset" onClick={handleResetFilters}>
                  Reset Filter
                </button>
              </div>
            )}
          </div>

          {/* Score History Section (untuk completed tab) */}
          {activeTab === "completed" && completedQuizzes.length > 0 && (
            <div className="score-history-section">
              <h2 className="section-title">📊 Score History</h2>
              <div className="history-table-wrapper">
                <table className="history-table">
                  <thead>
                    <tr>
                      <th>Kuis</th>
                      <th>Last Score</th>
                      <th>Best Score</th>
                      <th>Attempts</th>
                      <th>Last Attempt</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completedQuizzes.map((quiz) => (
                      <tr key={quiz.id}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ fontSize: "20px" }}>{quiz.icon}</span>
                            <strong>{quiz.title}</strong>
                          </div>
                        </td>
                        <td>
                          <span
                            className="score-badge"
                            style={{ color: getScoreColor(quiz.lastScore) }}
                          >
                            {quiz.lastScore}%
                          </span>
                        </td>
                        <td>
                          <span
                            className="score-badge"
                            style={{ color: getScoreColor(quiz.bestScore) }}
                          >
                            🏆 {quiz.bestScore}%
                          </span>
                        </td>
                        <td>{quiz.attempts}x</td>
                        <td style={{ fontSize: "13px", color: "#6b7280" }}>
                          {new Date(quiz.lastAttempt).toLocaleString("id-ID")}
                        </td>
                        <td>
                          <span className={`status-badge ${quiz.bestScore >= 85 ? "excellent" : quiz.bestScore >= 70 ? "good" : "need-improve"}`}>
                            {quiz.bestScore >= 85 ? "✨ Excellent" : quiz.bestScore >= 70 ? "👍 Good" : "📚 Need Practice"}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn-table-action"
                            onClick={() => navigate(`/quiz/${quiz.id}/result`)}
                            title="Lihat Detail"
                          >
                            👁️
                          </button>
                          <button
                            className="btn-table-action"
                            onClick={() => navigate(`/quiz/${quiz.id}`)}
                            title="Retry"
                          >
                            🔄
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default QuizListPage;
