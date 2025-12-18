import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DashboardAdmin.css";

import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import { LoadingState } from "../components/ErrorStates";

/* ==================== SAMPLE DATA ==================== */

// System Stats
const STATS = [
  { id: 1, icon: "👥", value: "156", label: "Total Pengguna", detail: "120 siswa, 25 guru, 11 admin", colorClass: "stat-blue" },
  { id: 2, icon: "📚", value: "48", label: "Total Konten", detail: "28 materi, 12 kuis, 8 artikel", colorClass: "stat-green" },
  { id: 3, icon: "⚡", value: "2.4k", label: "Aktivitas Hari Ini", detail: "Login, upload, submit", colorClass: "stat-purple" },
  { id: 4, icon: "🖥️", value: "99.8%", label: "System Uptime", detail: "Last 30 days", colorClass: "stat-orange" },
];

// Users data
const USERS = [
  { id: 1, name: "Bima Prasetyo", email: "bima@example.com", role: "siswa", status: "aktif", lastLogin: "2025-12-11 14:30", createdAt: "2025-09-01" },
  { id: 2, name: "Ayu Lestari", email: "ayu@example.com", role: "siswa", status: "aktif", lastLogin: "2025-12-11 15:20", createdAt: "2025-09-01" },
  { id: 3, name: "Ibu Sri Wahyuni", email: "sri@example.com", role: "guru", status: "aktif", lastLogin: "2025-12-11 10:15", createdAt: "2025-08-15" },
  { id: 4, name: "Pak Budi Santoso", email: "budi@example.com", role: "guru", status: "nonaktif", lastLogin: "2025-12-09 08:45", createdAt: "2025-08-15" },
  { id: 5, name: "Admin Yosinau", email: "admin@yosinau.com", role: "admin", status: "aktif", lastLogin: "2025-12-11 16:00", createdAt: "2025-08-01" },
  { id: 6, name: "Citra Dewi", email: "citra@example.com", role: "siswa", status: "aktif", lastLogin: "2025-12-11 13:45", createdAt: "2025-09-05" },
  { id: 7, name: "Dimas Pratama", email: "dimas@example.com", role: "siswa", status: "aktif", lastLogin: "2025-12-11 11:20", createdAt: "2025-09-10" },
  { id: 8, name: "Ibu Rina", email: "rina@example.com", role: "guru", status: "aktif", lastLogin: "2025-12-11 09:30", createdAt: "2025-08-20" },
];

// Content data
const CONTENTS = {
  materi: [
    { id: 1, title: "Kata Benda dan Kata Kerja", author: "Ibu Sri", created: "2025-11-15", views: 245, status: "published" },
    { id: 2, title: "Tanda Baca dalam Kalimat", author: "Pak Budi", created: "2025-11-18", views: 189, status: "published" },
    { id: 3, title: "Membuat Paragraf Narasi", author: "Ibu Rina", created: "2025-11-20", views: 156, status: "draft" },
  ],
  kuis: [
    { id: 1, title: "Kuis Kata Benda", author: "Ibu Sri", created: "2025-11-16", attempts: 120, status: "published" },
    { id: 2, title: "Kuis Tanda Baca", author: "Pak Budi", created: "2025-11-19", attempts: 98, status: "published" },
    { id: 3, title: "Kuis Sinonim Antonim", author: "Ibu Rina", created: "2025-11-23", attempts: 45, status: "draft" },
  ],
  artikel: [
    { id: 1, title: "Tips Belajar Efektif", author: "Admin", created: "2025-11-10", views: 567, status: "published" },
    { id: 2, title: "Cara Meningkatkan Membaca", author: "Ibu Sri", created: "2025-11-12", views: 423, status: "published" },
    { id: 3, title: "Pentingnya Literasi", author: "Admin", created: "2025-11-25", views: 89, status: "draft" },
  ],
};

// Activity logs
const ACTIVITY_LOGS = [
  { id: 1, user: "Bima Prasetyo", action: "Login ke sistem", timestamp: "2025-12-11 14:30:15", type: "auth" },
  { id: 2, user: "Ibu Sri", action: "Upload materi baru: Kata Benda", timestamp: "2025-12-11 14:15:22", type: "content" },
  { id: 3, user: "Ayu Lestari", action: "Submit tugas: Karangan Narasi", timestamp: "2025-12-11 14:00:45", type: "submission" },
  { id: 4, user: "Admin Yosinau", action: "Tambah user baru: Dimas Pratama", timestamp: "2025-12-11 13:45:12", type: "admin" },
  { id: 5, user: "Pak Budi", action: "Buat kuis baru: Kuis Tanda Baca", timestamp: "2025-12-11 13:30:08", type: "content" },
  { id: 6, user: "Citra Dewi", action: "Kerjakan kuis: Kata Benda", timestamp: "2025-12-11 13:15:33", type: "quiz" },
  { id: 7, user: "Ibu Rina", action: "Edit materi: Paragraf Narasi", timestamp: "2025-12-11 12:50:19", type: "content" },
  { id: 8, user: "Admin", action: "Export laporan bulanan", timestamp: "2025-12-11 12:30:45", type: "report" },
];

// System logs
const SYSTEM_LOGS = [
  { id: 1, event: "Database Backup", status: "success", timestamp: "2025-12-11 03:00:00", message: "Backup completed successfully" },
  { id: 2, event: "System Update", status: "success", timestamp: "2025-12-10 22:00:00", message: "Updated to version 1.5.2" },
  { id: 3, event: "Email Service", status: "warning", timestamp: "2025-12-11 10:15:33", message: "Email queue delayed (5 pending)" },
  { id: 4, event: "API Request Spike", status: "info", timestamp: "2025-12-11 14:30:00", message: "300+ requests in last 5 min" },
  { id: 5, event: "Storage Alert", status: "warning", timestamp: "2025-12-11 11:00:00", message: "Storage usage: 78% (7.8GB / 10GB)" },
];

// Analytics data
const ANALYTICS = {
  userGrowth: [
    { month: "Jul", users: 45 },
    { month: "Aug", users: 68 },
    { month: "Sep", users: 92 },
    { month: "Oct", users: 118 },
    { month: "Nov", users: 142 },
    { month: "Dec", users: 156 },
  ],
  contentStats: {
    totalContent: 48,
    published: 40,
    draft: 8,
    archived: 12,
  },
  activityStats: {
    today: 2405,
    yesterday: 1987,
    thisWeek: 15234,
    thisMonth: 58932,
  },
};

/* ==================== REUSABLE COMPONENTS ==================== */

function StatCard({ icon, value, label, detail, colorClass }) {
  return (
    <div className={`stat-card ${colorClass}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-main">
        <p className="stat-value">{value}</p>
        <p className="stat-label">{label}</p>
        {detail && <p className="stat-detail">{detail}</p>}
      </div>
    </div>
  );
}

/* ==================== MAIN COMPONENT ==================== */

function DashboardAdmin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("overview"); // overview, users, content, analytics, logs
  const [activeTab, setActiveTab] = useState("semua"); // For users filtering
  const [activeContentTab, setActiveContentTab] = useState("materi"); // For content management
  const [searchTerm, setSearchTerm] = useState("");

  const adminName = "Admin Yosinau";
  const initial = "A";

  // Filter users by role
  const filteredUsers = USERS.filter((user) => {
    const matchSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = activeTab === "semua" || user.role === activeTab;
    return matchSearch && matchRole;
  });

  // Get icon for activity type
  const getActivityIcon = (type) => {
    switch (type) {
      case "auth": return "🔐";
      case "content": return "📄";
      case "submission": return "📤";
      case "admin": return "⚙️";
      case "quiz": return "✏️";
      case "report": return "📊";
      default: return "📌";
    }
  };

  // Get status color for system logs
  const getStatusColor = (status) => {
    switch (status) {
      case "success": return "#10b981";
      case "warning": return "#f59e0b";
      case "error": return "#ef4444";
      case "info": return "#3b82f6";
      default: return "#6b7280";
    }
  };

  if (isLoading) {
    return <LoadingState message="Memuat dashboard admin..." />;
  }

  return (
    <>
      <MainNavbar />

      <div className="da-wrap">
        {/* ========== WELCOME CARD ========== */}
        <div className="da-welcome-card">
          <div className="da-welcome">
            <h1>
              Dashboard Admin <span>⚡</span>
            </h1>
            <p>Kelola pengguna, konten, dan monitor sistem Yosinau</p>
          </div>
          <div className="da-avatar">{initial}</div>
        </div>

        {/* ========== STATS CARDS ========== */}
        <div className="da-stats">
          {STATS.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </div>

        {/* ========== NAVIGATION TABS ========== */}
        <div className="management-section">
          <div className="management-tabs">
            <button
              className={`tab-btn ${activeSection === "overview" ? "active" : ""}`}
              onClick={() => setActiveSection("overview")}
            >
              📊 Overview
            </button>
            <button
              className={`tab-btn ${activeSection === "users" ? "active" : ""}`}
              onClick={() => setActiveSection("users")}
            >
              👥 User Management
            </button>
            <button
              className={`tab-btn ${activeSection === "content" ? "active" : ""}`}
              onClick={() => setActiveSection("content")}
            >
              📚 Content Management
            </button>
            <button
              className={`tab-btn ${activeSection === "analytics" ? "active" : ""}`}
              onClick={() => setActiveSection("analytics")}
            >
              📈 System Analytics
            </button>
            <button
              className={`tab-btn ${activeSection === "logs" ? "active" : ""}`}
              onClick={() => setActiveSection("logs")}
            >
              📋 Reports & Logs
            </button>
          </div>

          {/* ========== SECTION: OVERVIEW ========== */}
          {activeSection === "overview" && (
            <div className="management-content">
              <h2 style={{ marginBottom: "20px" }}>📊 System Overview</h2>

              {/* Quick Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
                <div style={{
                  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                  padding: "24px",
                  borderRadius: "12px",
                  color: "#fff"
                }}>
                  <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>Aktivitas Hari Ini</div>
                  <div style={{ fontSize: "32px", fontWeight: 700 }}>{ANALYTICS.activityStats.today.toLocaleString()}</div>
                  <div style={{ fontSize: "13px", opacity: 0.85, marginTop: "8px" }}>
                    +21% dari kemarin
                  </div>
                </div>

                <div style={{
                  background: "linear-gradient(135deg, #10b981, #059669)",
                  padding: "24px",
                  borderRadius: "12px",
                  color: "#fff"
                }}>
                  <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>Konten Published</div>
                  <div style={{ fontSize: "32px", fontWeight: 700 }}>{ANALYTICS.contentStats.published}</div>
                  <div style={{ fontSize: "13px", opacity: 0.85, marginTop: "8px" }}>
                    {ANALYTICS.contentStats.draft} draft menunggu
                  </div>
                </div>

                <div style={{
                  background: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
                  padding: "24px",
                  borderRadius: "12px",
                  color: "#fff"
                }}>
                  <div style={{ fontSize: "14px", opacity: 0.9, marginBottom: "8px" }}>User Growth</div>
                  <div style={{ fontSize: "32px", fontWeight: 700 }}>+38</div>
                  <div style={{ fontSize: "13px", opacity: 0.85, marginTop: "8px" }}>
                    User baru bulan ini
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div>
                <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>⚡ Aktivitas Terbaru</h3>
                <div style={{ background: "#f9fafb", padding: "16px", borderRadius: "12px" }}>
                  {ACTIVITY_LOGS.slice(0, 5).map((log) => (
                    <div key={log.id} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px",
                      background: "#fff",
                      borderRadius: "8px",
                      marginBottom: "8px",
                      border: "1px solid #e5e7eb"
                    }}>
                      <span style={{ fontSize: "24px" }}>{getActivityIcon(log.type)}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: "14px" }}>{log.user}</div>
                        <div style={{ fontSize: "13px", color: "#6b7280" }}>{log.action}</div>
                      </div>
                      <div style={{ fontSize: "12px", color: "#9ca3af" }}>
                        {new Date(log.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========== SECTION: USER MANAGEMENT ========== */}
          {activeSection === "users" && (
            <div className="management-content">
              <div className="content-header">
                <div className="filter-tabs">
                  <button
                    className={`filter-btn ${activeTab === "semua" ? "active" : ""}`}
                    onClick={() => setActiveTab("semua")}
                  >
                    Semua ({USERS.length})
                  </button>
                  <button
                    className={`filter-btn ${activeTab === "siswa" ? "active" : ""}`}
                    onClick={() => setActiveTab("siswa")}
                  >
                    🧑‍🎓 Siswa ({USERS.filter(u => u.role === "siswa").length})
                  </button>
                  <button
                    className={`filter-btn ${activeTab === "guru" ? "active" : ""}`}
                    onClick={() => setActiveTab("guru")}
                  >
                    👩‍🏫 Guru ({USERS.filter(u => u.role === "guru").length})
                  </button>
                  <button
                    className={`filter-btn ${activeTab === "admin" ? "active" : ""}`}
                    onClick={() => setActiveTab("admin")}
                  >
                    🧑‍💻 Admin ({USERS.filter(u => u.role === "admin").length})
                  </button>
                </div>

                <button className="btn-add" onClick={() => alert("Form tambah user baru")}>
                  + Tambah User
                </button>
              </div>

              {/* Search */}
              <input
                type="text"
                placeholder="🔍 Cari nama atau email..."
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  fontSize: "14px",
                  marginBottom: "20px",
                  outline: "none"
                }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {/* Users Table */}
              <div className="data-table">
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Nama</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Last Login</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user, idx) => (
                      <tr key={user.id}>
                        <td>{idx + 1}</td>
                        <td><strong>{user.name}</strong></td>
                        <td>{user.email}</td>
                        <td>
                          <span className={`role-badge ${user.role}`}>
                            {user.role === "siswa" ? "🧑‍🎓" : user.role === "guru" ? "👩‍🏫" : "🧑‍💻"} {user.role}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge ${user.status}`}>
                            ● {user.status === "aktif" ? "Aktif" : "Nonaktif"}
                          </span>
                        </td>
                        <td>{new Date(user.lastLogin).toLocaleString("id-ID")}</td>
                        <td>
                          <button className="btn-icon" title="Lihat Detail" onClick={() => alert(`Detail ${user.name}`)}>
                            👁️
                          </button>
                          <button className="btn-icon" title="Edit" onClick={() => alert(`Edit ${user.name}`)}>
                            ✏️
                          </button>
                          <button className="btn-icon" title="Reset Password" onClick={() => alert("Reset password")}>
                            🔑
                          </button>
                          <button className="btn-icon delete" title="Hapus" onClick={() => alert("Hapus user")}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========== SECTION: CONTENT MANAGEMENT ========== */}
          {activeSection === "content" && (
            <div className="management-content">
              <div className="content-header">
                <div className="filter-tabs">
                  <button
                    className={`filter-btn ${activeContentTab === "materi" ? "active" : ""}`}
                    onClick={() => setActiveContentTab("materi")}
                  >
                    📄 Materi ({CONTENTS.materi.length})
                  </button>
                  <button
                    className={`filter-btn ${activeContentTab === "kuis" ? "active" : ""}`}
                    onClick={() => setActiveContentTab("kuis")}
                  >
                    ✏️ Kuis ({CONTENTS.kuis.length})
                  </button>
                  <button
                    className={`filter-btn ${activeContentTab === "artikel" ? "active" : ""}`}
                    onClick={() => setActiveContentTab("artikel")}
                  >
                    📰 Artikel ({CONTENTS.artikel.length})
                  </button>
                </div>

                <button className="btn-add" onClick={() => alert(`Form buat ${activeContentTab} baru`)}>
                  + Tambah {activeContentTab.charAt(0).toUpperCase() + activeContentTab.slice(1)}
                </button>
              </div>

              {/* Content Table */}
              <div className="data-table">
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Judul</th>
                      <th>Pembuat</th>
                      <th>Tanggal</th>
                      <th>{activeContentTab === "kuis" ? "Attempts" : "Views"}</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CONTENTS[activeContentTab].map((item, idx) => (
                      <tr key={item.id}>
                        <td>{idx + 1}</td>
                        <td><strong>{item.title}</strong></td>
                        <td>{item.author}</td>
                        <td>{new Date(item.created).toLocaleDateString("id-ID")}</td>
                        <td>{activeContentTab === "kuis" ? item.attempts : item.views}</td>
                        <td>
                          <span className={`status-badge ${item.status === "published" ? "aktif" : "nonaktif"}`}>
                            {item.status === "published" ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td>
                          <button className="btn-icon" title="Lihat" onClick={() => alert("Preview konten")}>
                            👁️
                          </button>
                          <button className="btn-icon" title="Edit" onClick={() => alert("Edit konten")}>
                            ✏️
                          </button>
                          <button className="btn-icon" title="Publish/Unpublish" onClick={() => alert("Toggle status")}>
                            {item.status === "published" ? "📥" : "📤"}
                          </button>
                          <button className="btn-icon delete" title="Hapus" onClick={() => alert("Hapus konten")}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========== SECTION: ANALYTICS ========== */}
          {activeSection === "analytics" && (
            <div className="management-content">
              <h2 style={{ marginBottom: "20px" }}>📈 System Analytics</h2>

              {/* User Growth Chart Placeholder */}
              <div style={{
                background: "#fff",
                padding: "24px",
                borderRadius: "12px",
                border: "2px solid #e5e7eb",
                marginBottom: "24px"
              }}>
                <h3 style={{ fontSize: "16px", marginBottom: "16px" }}>📊 User Growth (Last 6 Months)</h3>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", height: "200px" }}>
                  {ANALYTICS.userGrowth.map((data) => (
                    <div key={data.month} style={{ flex: 1, textAlign: "center" }}>
                      <div style={{
                        height: `${(data.users / 160) * 100}%`,
                        background: "linear-gradient(180deg, #3b82f6, #2563eb)",
                        borderRadius: "8px 8px 0 0",
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "center",
                        padding: "8px",
                        color: "#fff",
                        fontWeight: 600,
                        fontSize: "14px"
                      }}>
                        {data.users}
                      </div>
                      <div style={{ marginTop: "8px", fontSize: "13px", fontWeight: 600, color: "#6b7280" }}>
                        {data.month}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
                <div style={{
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "12px",
                  border: "2px solid #e5e7eb"
                }}>
                  <h3 style={{ fontSize: "16px", marginBottom: "16px" }}>⚡ Activity Stats</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>Today:</span>
                      <strong>{ANALYTICS.activityStats.today.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>Yesterday:</span>
                      <strong>{ANALYTICS.activityStats.yesterday.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>This Week:</span>
                      <strong>{ANALYTICS.activityStats.thisWeek.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>This Month:</span>
                      <strong>{ANALYTICS.activityStats.thisMonth.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                <div style={{
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "12px",
                  border: "2px solid #e5e7eb"
                }}>
                  <h3 style={{ fontSize: "16px", marginBottom: "16px" }}>📚 Content Stats</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>Total Content:</span>
                      <strong>{ANALYTICS.contentStats.totalContent}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>Published:</span>
                      <strong style={{ color: "#10b981" }}>{ANALYTICS.contentStats.published}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>Draft:</span>
                      <strong style={{ color: "#f59e0b" }}>{ANALYTICS.contentStats.draft}</strong>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#6b7280" }}>Archived:</span>
                      <strong style={{ color: "#6b7280" }}>{ANALYTICS.contentStats.archived}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========== SECTION: REPORTS & LOGS ========== */}
          {activeSection === "logs" && (
            <div className="management-content">
              <h2 style={{ marginBottom: "20px" }}>📋 Reports & Logs</h2>

              {/* Export Reports */}
              <div style={{
                background: "linear-gradient(135deg, #f59e0b, #d97706)",
                padding: "20px",
                borderRadius: "12px",
                color: "#fff",
                marginBottom: "24px"
              }}>
                <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>📊 Export Reports</h3>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <button style={{
                    background: "#fff",
                    color: "#d97706",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }} onClick={() => alert("Export user report")}>
                    👥 User Report
                  </button>
                  <button style={{
                    background: "#fff",
                    color: "#d97706",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }} onClick={() => alert("Export content report")}>
                    📚 Content Report
                  </button>
                  <button style={{
                    background: "#fff",
                    color: "#d97706",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }} onClick={() => alert("Export activity report")}>
                    ⚡ Activity Report
                  </button>
                </div>
              </div>

              {/* Activity Logs */}
              <div style={{ marginBottom: "24px" }}>
                <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>📜 Activity Logs</h3>
                <div className="data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>User</th>
                        <th>Action</th>
                        <th>Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ACTIVITY_LOGS.map((log) => (
                        <tr key={log.id}>
                          <td><span style={{ fontSize: "20px" }}>{getActivityIcon(log.type)}</span></td>
                          <td><strong>{log.user}</strong></td>
                          <td>{log.action}</td>
                          <td style={{ fontSize: "13px", color: "#6b7280" }}>
                            {new Date(log.timestamp).toLocaleString("id-ID")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* System Logs */}
              <div>
                <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>🖥️ System Logs</h3>
                <div className="data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Status</th>
                        <th>Event</th>
                        <th>Message</th>
                        <th>Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SYSTEM_LOGS.map((log) => (
                        <tr key={log.id}>
                          <td>
                            <span style={{
                              display: "inline-block",
                              width: "8px",
                              height: "8px",
                              borderRadius: "50%",
                              background: getStatusColor(log.status),
                              marginRight: "8px"
                            }} />
                            <strong style={{ color: getStatusColor(log.status) }}>
                              {log.status.toUpperCase()}
                            </strong>
                          </td>
                          <td><strong>{log.event}</strong></td>
                          <td>{log.message}</td>
                          <td style={{ fontSize: "13px", color: "#6b7280" }}>
                            {new Date(log.timestamp).toLocaleString("id-ID")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chat bubble */}
      <div className="chat-bubble" onClick={() => navigate("/forum")}>
        💬
        <div className="chat-badge">3</div>
      </div>

      <Footer />
    </>
  );
}

export default DashboardAdmin;
