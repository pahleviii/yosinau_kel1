import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DashboardSiswa.css";

import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import StudyCalendar from "../components/StudyCalendar";
import { LoadingState } from "../components/ErrorStates";

/* ---------- Sample data ---------- */
const STATS = [
  { id: 1, icon: "📚", value: "12", label: "Materi Dipelajari", colorClass: "stat-blue" },
  { id: 2, icon: "✅", value: "8", label: "Kuis Dikerjakan", colorClass: "stat-green" },
  { id: 3, icon: "🏆", value: "85%", label: "Rata-rata Skor", colorClass: "stat-red" },
  { id: 4, icon: "🏅", value: "#5", label: "Peringkat Kelas", colorClass: "stat-yellow" },
];

const PROGRESS = [
  { id: 1, title: "Bahasa Indonesia Unit 1", pct: 100, color: "linear-gradient(90deg,#06b6d4,#14b8a6)" },
  { id: 2, title: "Bahasa Indonesia Unit 2", pct: 75, color: "linear-gradient(90deg,#3b82f6,#2563eb)" },
  { id: 3, title: "Bahasa Indonesia Unit 3", pct: 30, color: "linear-gradient(90deg,#fb923c,#f97316)" },
];

const ACTIVITIES = [
  { id: 1, title: "Kuis Kata Benda dan Kata Kerja", time: "2 jam lalu", score: 90, icon: "✏️", bg: "#FFFBEB" },
  { id: 2, title: "Membaca Nyaring", time: "1 hari lalu", icon: "📖", bg: "#EFF6FF" },
  { id: 3, title: "Tugas Menulis Paragraf", time: "2 hari lalu", icon: "📝", bg: "#FEF2F2", score: 88 },
  { id: 4, title: "Kuis Ejaan dan Tanda Baca", time: "3 hari lalu", icon: "✏️", bg: "#FFFBEB", score: 92 },
];

const BADGES = [
  { id: 1, icon: "📘", title: "Pembaca Rajin", desc: "Selesaikan 10 materi", status: "done" },
  { id: 2, icon: "🏆", title: "Juara Kuis", desc: "Skor sempurna 5 kuis", status: "done" },
  { id: 3, icon: "⭐", title: "Bintang Kelas", desc: "Masuk top 5 leaderboard", status: "done" },
  { id: 4, icon: "✍️", title: "Penulis Hebat", desc: "Selesaikan 20 tugas", status: "inprogress" },
  { id: 5, icon: "🎓", title: "Rajin Belajar", desc: "Login 30 hari berturut-turut", status: "done" },
  { id: 6, icon: "🤝", title: "Kolaborator", desc: "Bantu 10 teman di chat", status: "locked" },
];

const QUICK = [
  { id: 1, icon: "📂", title: "Lihat Materi", bg: "#ECFDF5", path: "/materi" },
  { id: 2, icon: "✏️", title: "Kerjakan Kuis", bg: "#FFF7ED", path: "/quiz-list" },
  { id: 3, icon: "📤", title: "Upload Tugas", bg: "#F3F4F6", path: "/upload-tugas" },
  { id: 4, icon: "🏆", title: "Leaderboard", bg: "#FFFBEB", path: "/leaderboard" },
];

/* ---------- Reusable components ---------- */
function StatCard({ icon, value, label, colorClass }) {
  return (
    <div className={`stat-card ${colorClass}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-main">
        <p className="stat-value">{value}</p>
        <p className="stat-label">{label}</p>
      </div>
    </div>
  );
}

function ProgressRow({ title, pct, color }) {
  return (
    <div className="progress-row">
      <div className="row-top">
        <span className="row-title">{title}</span>
        <span className="row-pct">{pct}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function ActivityItem({ title, time, score, icon, bg }) {
  return (
    <div className="activity-item" style={{ background: bg }}>
      <div className="act-icon">{icon}</div>
      <div className="act-content">
        <div className="title">{title}</div>
        <div className="time">{time}</div>
      </div>
      {typeof score === "number" && <div className="act-score">{score}</div>}
    </div>
  );
}

function BadgeCard({ icon, title, desc, status }) {
  const isDone = status === "done";
  const isLocked = status === "locked";

  return (
    <div className={`badge-card ${isLocked ? "locked" : ""}`}>
      {isDone && <div className="badge-check">✓</div>}
      <div className="badge-icon">{icon}</div>
      <div className="badge-title">{title}</div>
      <div className="badge-desc">{desc}</div>
    </div>
  );
}

function QuickCard({ icon, title, bg, onClick }) {
  return (
    <div className="quick-card" onClick={onClick}>
      <div className="quick-icon" style={{ background: bg }}>
        {icon}
      </div>
      <h3>{title}</h3>
    </div>
  );
}

/* ---------- Main component ---------- */
function DashboardSiswa() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  // Nama siswa bisa diambil dari context / localStorage
  const userName = "Budi";

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (isLoading) {
    return <LoadingState message="Memuat dashboard siswa..." />;
  }

  const initial = userName ? userName.charAt(0).toUpperCase() : "S";

  return (
    <>
      <MainNavbar />

      <div className="ds-wrap">
        {/* Welcome card */}
        <div className="ds-welcome-card">
          <div className="ds-welcome">
            <h1>
              Halo, {userName} <span>👋</span>
            </h1>
            <p>Ayo lanjutkan perjalanan belajarmu hari ini</p>
          </div>
          <div className="ds-avatar">{initial}</div>
        </div>

        {/* Stats cards */}
        <div className="ds-stats">
          {STATS.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </div>

        {/* Main grid: Progress + Activity */}
        <div className="ds-main">
          {/* Left: Progress */}
          <div className="progress-card">
            <h2 style={{ marginBottom: "18px", fontSize: "20px" }}>Progres Belajar</h2>
            {PROGRESS.map((p) => (
              <ProgressRow key={p.id} {...p} />
            ))}

            {/* ✅ TAMBAHAN: Kalender Belajar */}
            <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #e5e7eb" }}>
              <h3 style={{ marginBottom: "12px", fontSize: "18px" }}>📅 Kalender Belajar</h3>
              <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "16px" }}>
                Lihat jadwal kuis, tugas, dan aktivitas belajarmu
              </p>
              <StudyCalendar />
            </div>
          </div>

          {/* Right: Activity */}
          <div className="activity-card">
            <h2 style={{ marginBottom: "18px", fontSize: "20px" }}>Aktivitas Terakhir</h2>
            {ACTIVITIES.map((act) => (
              <ActivityItem key={act.id} {...act} />
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="badges-wrap">
          <h2>Lencana Pencapaian</h2>
          <div className="badges-grid">
            {BADGES.map((b) => (
              <BadgeCard key={b.id} {...b} />
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="quick-grid">
          {QUICK.map((q) => (
            <QuickCard key={q.id} {...q} onClick={() => navigate(q.path)} />
          ))}
        </div>
      </div>

      {/* ✅ Chat bubble - Mengarah ke Forum */}
      <div className="chat-bubble" onClick={() => navigate("/forum")}>
        💬
        <div className="chat-badge">5</div>
      </div>

      <Footer />
    </>
  );
}

export default DashboardSiswa;
