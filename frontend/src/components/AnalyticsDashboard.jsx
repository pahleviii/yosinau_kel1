import React, { useState } from "react";
import "./AnalyticsDashboard.css";

function AnalyticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  // Mock analytics data
  const analytics = {
    overview: {
      totalStudents: 145,
      activeStudents: 98,
      totalMaterials: 24,
      totalQuizzes: 18,
      avgScore: 85,
      completionRate: 67,
      totalPoints: 412500,
      streak: 12,
    },
    recentActivity: [
      { student: "Dafa Ramadhan", action: "Menyelesaikan Kuis Kata Benda", score: 90, time: "5 menit lalu" },
      { student: "Ayu Lestari", action: "Upload Tugas Menulis", score: 88, time: "12 menit lalu" },
      { student: "Bima Prasetyo", action: "Membaca Materi Unit 2", time: "25 menit lalu" },
      { student: "Citra Dewi", action: "Menyelesaikan Kuis Kata Kerja", score: 92, time: "1 jam lalu" },
    ],
    topStudents: [
      { rank: 1, name: "Bima Prasetyo", points: 5280, badge: "🥇" },
      { rank: 2, name: "Ayu Lestari", points: 4920, badge: "🥈" },
      { rank: 3, name: "Citra Dewi", points: 4550, badge: "🥉" },
      { rank: 4, name: "Dafa Ramadhan", points: 2850, badge: "4" },
      { rank: 5, name: "Eka Pratama", points: 2650, badge: "5" },
    ],
    materialProgress: [
      { name: "Unit 1: Kata Benda", completion: 92, students: 133 },
      { name: "Unit 1: Kata Kerja", completion: 88, students: 127 },
      { name: "Unit 2: Kalimat", completion: 75, students: 108 },
      { name: "Unit 2: Paragraf", completion: 62, students: 89 },
      { name: "Unit 3: Menulis", completion: 45, students: 65 },
    ],
    quizPerformance: [
      { name: "Kuis Kata Benda", attempts: 120, avgScore: 85, passRate: 92 },
      { name: "Kuis Kata Kerja", attempts: 98, avgScore: 82, passRate: 88 },
      { name: "Kuis Kalimat", attempts: 87, avgScore: 79, passRate: 85 },
      { name: "Kuis Paragraf", attempts: 65, avgScore: 76, passRate: 81 },
    ],
    weeklyActivity: [
      { day: "Sen", activities: 45 },
      { day: "Sel", activities: 62 },
      { day: "Rab", activities: 58 },
      { day: "Kam", activities: 71 },
      { day: "Jum", activities: 54 },
      { day: "Sab", activities: 38 },
      { day: "Min", activities: 25 },
    ],
  };

  const maxActivity = Math.max(...analytics.weeklyActivity.map((d) => d.activities));

  return (
    <div className="analytics-dashboard">
      <div className="analytics-header">
        <div className="header-left">
          <h2>📊 Analytics Dashboard</h2>
          <p>Pantau performa dan aktivitas pembelajaran</p>
        </div>
        <select
          className="period-select"
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
        >
          <option value="today">Hari Ini</option>
          <option value="week">Minggu Ini</option>
          <option value="month">Bulan Ini</option>
          <option value="semester">Semester Ini</option>
        </select>
      </div>

      {/* Overview Stats */}
      <div className="stats-overview">
        <div className="stat-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-value">{analytics.overview.totalStudents}</div>
            <div className="stat-label">Total Siswa</div>
            <div className="stat-trend positive">
              +12% dari bulan lalu
            </div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{analytics.overview.activeStudents}</div>
            <div className="stat-label">Siswa Aktif</div>
            <div className="stat-trend positive">
              +8% dari bulan lalu
            </div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">{analytics.overview.avgScore}%</div>
            <div className="stat-label">Rata-rata Nilai</div>
            <div className="stat-trend positive">
              +5% dari bulan lalu
            </div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <div className="stat-value">{analytics.overview.completionRate}%</div>
            <div className="stat-label">Tingkat Penyelesaian</div>
            <div className="stat-trend negative">
              -3% dari bulan lalu
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="analytics-grid">
        {/* Weekly Activity Chart */}
        <div className="analytics-card full-width">
          <h3 className="card-title">📅 Aktivitas Mingguan</h3>
          <div className="activity-chart">
            {analytics.weeklyActivity.map((data) => (
              <div key={data.day} className="chart-bar-wrapper">
                <div className="chart-bar">
                  <div
                    className="bar-fill"
                    style={{ height: `${(data.activities / maxActivity) * 100}%` }}
                  >
                    <span className="bar-value">{data.activities}</span>
                  </div>
                </div>
                <div className="chart-label">{data.day}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Material Progress */}
        <div className="analytics-card">
          <h3 className="card-title">📚 Progress Materi</h3>
          <div className="progress-list">
            {analytics.materialProgress.map((item, index) => (
              <div key={index} className="progress-item-analytics">
                <div className="progress-header-analytics">
                  <span className="progress-name-analytics">{item.name}</span>
                  <span className="progress-value">{item.completion}%</span>
                </div>
                <div className="progress-bar-analytics">
                  <div
                    className="progress-fill-analytics"
                    style={{ width: `${item.completion}%` }}
                  />
                </div>
                <div className="progress-footer-analytics">
                  {item.students} siswa
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Performance */}
        <div className="analytics-card">
          <h3 className="card-title">📝 Performa Kuis</h3>
          <div className="quiz-performance-list">
            {analytics.quizPerformance.map((quiz, index) => (
              <div key={index} className="quiz-item">
                <div className="quiz-name">{quiz.name}</div>
                <div className="quiz-stats">
                  <span className="quiz-stat">
                    📊 {quiz.attempts} percobaan
                  </span>
                  <span className="quiz-stat">
                    ⭐ {quiz.avgScore}% avg
                  </span>
                  <span className="quiz-stat success">
                    ✓ {quiz.passRate}% lulus
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Students */}
        <div className="analytics-card">
          <h3 className="card-title">🏆 Leaderboard</h3>
          <div className="leaderboard-list">
            {analytics.topStudents.map((student) => (
              <div key={student.rank} className="leaderboard-item">
                <div className="rank-badge">{student.badge}</div>
                <div className="student-info-leaderboard">
                  <div className="student-name-leaderboard">{student.name}</div>
                  <div className="student-points">{student.points.toLocaleString()} poin</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="analytics-card">
          <h3 className="card-title">🕐 Aktivitas Terbaru</h3>
          <div className="activity-feed">
            {analytics.recentActivity.map((activity, index) => (
              <div key={index} className="activity-item-feed">
                <div className="activity-avatar">{activity.student[0]}</div>
                <div className="activity-content-feed">
                  <div className="activity-student">{activity.student}</div>
                  <div className="activity-action">{activity.action}</div>
                  {activity.score && (
                    <div className="activity-score">Nilai: {activity.score}</div>
                  )}
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;
