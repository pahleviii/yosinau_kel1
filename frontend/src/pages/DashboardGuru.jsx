import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DashboardGuru.css";

import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import { LoadingState } from "../components/ErrorStates";

/* ==================== SAMPLE DATA ==================== */

// Stats untuk overview
const STATS = [
  { id: 1, icon: "👥", value: "45", label: "Total Siswa", colorClass: "stat-blue" },
  { id: 2, icon: "📚", value: "12", label: "Materi Aktif", colorClass: "stat-green" },
  { id: 3, icon: "✏️", value: "8", label: "Kuis Aktif", colorClass: "stat-yellow" },
  { id: 4, icon: "📝", value: "23", label: "Tugas Pending", colorClass: "stat-orange" },
];

// Daftar siswa
const STUDENTS = [
  { id: 1, name: "Ahmad Rizki", nisn: "0012345678", class: "5A", avgScore: 88, attendance: 95, status: "active" },
  { id: 2, name: "Siti Nurhaliza", nisn: "0012345679", class: "5A", avgScore: 92, attendance: 98, status: "active" },
  { id: 3, name: "Budi Santoso", nisn: "0012345680", class: "5B", avgScore: 75, attendance: 85, status: "active" },
  { id: 4, name: "Dewi Lestari", nisn: "0012345681", class: "5A", avgScore: 90, attendance: 96, status: "active" },
  { id: 5, name: "Rudi Hermawan", nisn: "0012345682", class: "5B", avgScore: 78, attendance: 88, status: "active" },
  { id: 6, name: "Maya Kusuma", nisn: "0012345683", class: "5A", avgScore: 85, attendance: 92, status: "active" },
  { id: 7, name: "Farhan Maulana", nisn: "0012345684", class: "5B", avgScore: 82, attendance: 90, status: "active" },
  { id: 8, name: "Rina Wijaya", nisn: "0012345685", class: "5A", avgScore: 94, attendance: 99, status: "active" },
];

// Materi yang sudah dibuat
const MATERIALS = [
  { id: 1, title: "Kata Benda dan Kata Kerja", type: "Materi", class: "5A, 5B", date: "2025-11-15", status: "published" },
  { id: 2, title: "Tanda Baca dalam Kalimat", type: "Materi", class: "5A", date: "2025-11-18", status: "published" },
  { id: 3, title: "Membuat Paragraf Narasi", type: "Materi", class: "5A, 5B", date: "2025-11-20", status: "draft" },
  { id: 4, title: "Sinonim dan Antonim", type: "Materi", class: "5B", date: "2025-11-22", status: "published" },
];

// Kuis yang sudah dibuat
const QUIZZES = [
  { id: 1, title: "Kuis Kata Benda dan Kata Kerja", questions: 10, duration: 15, class: "5A, 5B", date: "2025-11-16", status: "published" },
  { id: 2, title: "Kuis Tanda Baca", questions: 8, duration: 10, class: "5A", date: "2025-11-19", status: "published" },
  { id: 3, title: "Kuis Sinonim Antonim", questions: 12, duration: 20, class: "5B", date: "2025-11-23", status: "draft" },
];

// Tugas yang menunggu review
const PENDING_TASKS = [
  { id: 1, student: "Ahmad Rizki", task: "Membuat Karangan", class: "5A", submitted: "2025-12-10 14:30", status: "pending" },
  { id: 2, student: "Siti Nurhaliza", task: "Membuat Karangan", class: "5A", submitted: "2025-12-10 15:20", status: "pending" },
  { id: 3, student: "Budi Santoso", task: "Analisis Teks", class: "5B", submitted: "2025-12-11 09:15", status: "pending" },
  { id: 4, student: "Dewi Lestari", task: "Membuat Karangan", class: "5A", submitted: "2025-12-11 10:45", status: "pending" },
  { id: 5, student: "Rudi Hermawan", task: "Analisis Teks", class: "5B", submitted: "2025-12-11 11:30", status: "pending" },
];

// Assignments yang sudah dibuat
const ASSIGNMENTS = [
  { id: 1, title: "Membuat Karangan Narasi", class: "5A, 5B", deadline: "2025-12-15", submitted: 12, total: 45, status: "active" },
  { id: 2, title: "Analisis Teks Deskriptif", class: "5B", deadline: "2025-12-18", submitted: 5, total: 20, status: "active" },
  { id: 3, title: "Menulis Puisi", class: "5A", deadline: "2025-12-20", submitted: 0, total: 25, status: "active" },
];

// Analytics data
const ANALYTICS = [
  { label: "Rata-rata Nilai Kelas", value: "85.4", trend: "+3.2% dari bulan lalu", color: "purple" },
  { label: "Tingkat Kehadiran", value: "92%", trend: "+1.5% dari bulan lalu", color: "teal" },
  { label: "Tugas Terkumpul", value: "78%", trend: "-2.1% dari minggu lalu", color: "orange" },
];

// Quick actions
const QUICK_ACTIONS = [
  { id: 1, icon: "📤", title: "Upload Materi", bg: "blue" },
  { id: 2, icon: "✏️", title: "Buat Kuis", bg: "green" },
  { id: 3, icon: "📝", title: "Buat Tugas", bg: "teal" },
  { id: 4, icon: "📊", title: "Lihat Laporan", bg: "purple" },
];

/* ==================== REUSABLE COMPONENTS ==================== */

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

function AnalyticsCard({ label, value, trend, color }) {
  return (
    <div className={`analytics-card ${color}`}>
      <div className="analytics-label">{label}</div>
      <div className="analytics-value">{value}</div>
      <div className="analytics-trend">{trend}</div>
    </div>
  );
}

function ActionCard({ icon, title, bg, onClick }) {
  return (
    <div className="action-card" onClick={onClick}>
      <div className={`action-icon ${bg}`}>{icon}</div>
      <h3>{title}</h3>
    </div>
  );
}

/* ==================== MAIN COMPONENT ==================== */

function DashboardGuru() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("materi");
  const [activeSection, setActiveSection] = useState("overview"); // overview, students, assignments, content
  const [searchTerm, setSearchTerm] = useState("");
  const [filterClass, setFilterClass] = useState("all");

  const teacherName = "Bu Sarah";
  const initial = teacherName ? teacherName.charAt(0).toUpperCase() : "G";

  // Filter students
  const filteredStudents = STUDENTS.filter((student) => {
    const matchSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       student.nisn.includes(searchTerm);
    const matchClass = filterClass === "all" || student.class === filterClass;
    return matchSearch && matchClass;
  });

  // Handle quick actions
  const handleQuickAction = (actionTitle) => {
    if (actionTitle === "Upload Materi") {
      setActiveSection("content");
      setActiveTab("materi");
    } else if (actionTitle === "Buat Kuis") {
      setActiveSection("content");
      setActiveTab("kuis");
    } else if (actionTitle === "Buat Tugas") {
      setActiveSection("assignments");
    } else if (actionTitle === "Lihat Laporan") {
      // Navigate to reports page
      alert("Fitur laporan akan segera hadir!");
    }
  };

  if (isLoading) {
    return <LoadingState message="Memuat dashboard guru..." />;
  }

  return (
    <>
      <MainNavbar />

      <div className="dg-wrap">
        {/* ========== WELCOME CARD ========== */}
        <div className="dg-welcome-card">
          <div className="dg-welcome">
            <h1>
              Selamat Datang, {teacherName} <span>👋</span>
            </h1>
            <p>Kelola materi, kuis, dan tugas siswa dengan mudah</p>
          </div>
          <div className="dg-avatar">{initial}</div>
        </div>

        {/* ========== STATS CARDS ========== */}
        <div className="dg-stats">
          {STATS.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </div>

        {/* ========== NAVIGATION TABS ========== */}
        <div className="section-nav">
          <button
            className={`nav-btn ${activeSection === "overview" ? "active" : ""}`}
            onClick={() => setActiveSection("overview")}
          >
            📊 Overview
          </button>
          <button
            className={`nav-btn ${activeSection === "students" ? "active" : ""}`}
            onClick={() => setActiveSection("students")}
          >
            👥 Daftar Siswa
          </button>
          <button
            className={`nav-btn ${activeSection === "assignments" ? "active" : ""}`}
            onClick={() => setActiveSection("assignments")}
          >
            📝 Management Tugas
          </button>
          <button
            className={`nav-btn ${activeSection === "content" ? "active" : ""}`}
            onClick={() => setActiveSection("content")}
          >
            📚 Materi & Kuis
          </button>
        </div>

        {/* ========== SECTION: OVERVIEW ========== */}
        {activeSection === "overview" && (
          <>
            {/* Analytics */}
            <div className="analytics">
              <h2>📈 Analytics Performa Siswa</h2>
              <div className="analytics-grid">
                {ANALYTICS.map((item, idx) => (
                  <AnalyticsCard key={idx} {...item} />
                ))}
              </div>
            </div>

            {/* Pending Tasks */}
            <div className="pending-tasks">
              <div className="section-header">
                <h2>📋 Tugas Menunggu Review ({PENDING_TASKS.length})</h2>
                <button className="btn-add" onClick={() => setActiveSection("assignments")}>
                  Lihat Semua →
                </button>
              </div>

              <div className="task-list">
                {PENDING_TASKS.slice(0, 5).map((task) => (
                  <div key={task.id} className="task-item">
                    <div className="task-info">
                      <h3>{task.student}</h3>
                      <p>
                        <strong>Tugas:</strong> {task.task}
                      </p>
                      <span className="task-time">
                        Dikumpulkan: {new Date(task.submitted).toLocaleString("id-ID")}
                      </span>
                    </div>
                    <button className="btn-review" onClick={() => alert(`Review tugas ${task.student}`)}>
                      Review
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <h2>⚡ Quick Actions</h2>
              <div className="actions-grid">
                {QUICK_ACTIONS.map((action) => (
                  <ActionCard
                    key={action.id}
                    {...action}
                    onClick={() => handleQuickAction(action.title)}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/* ========== SECTION: DAFTAR SISWA ========== */}
        {activeSection === "students" && (
          <div className="students-section">
            <div className="section-header">
              <h2>👥 Daftar Siswa ({filteredStudents.length})</h2>
              <button className="btn-add" onClick={() => alert("Fitur tambah siswa (admin only)")}>
                + Tambah Siswa
              </button>
            </div>

            {/* Search & Filter */}
            <div className="search-filter">
              <input
                type="text"
                placeholder="🔍 Cari nama atau NISN..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select
                className="filter-select"
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
              >
                <option value="all">Semua Kelas</option>
                <option value="5A">Kelas 5A</option>
                <option value="5B">Kelas 5B</option>
              </select>
            </div>

            {/* Students Table */}
            <div className="content-table">
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama Siswa</th>
                    <th>NISN</th>
                    <th>Kelas</th>
                    <th>Rata-rata Nilai</th>
                    <th>Kehadiran</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, idx) => (
                    <tr key={student.id}>
                      <td>{idx + 1}</td>
                      <td><strong>{student.name}</strong></td>
                      <td>{student.nisn}</td>
                      <td>{student.class}</td>
                      <td>
                        <span style={{ 
                          color: student.avgScore >= 85 ? "#10b981" : student.avgScore >= 70 ? "#f59e0b" : "#ef4444",
                          fontWeight: 600
                        }}>
                          {student.avgScore}
                        </span>
                      </td>
                      <td>{student.attendance}%</td>
                      <td>
                        <span className="status-badge published">Aktif</span>
                      </td>
                      <td>
                        <button className="btn-icon" title="Lihat Detail" onClick={() => alert(`Detail ${student.name}`)}>
                          👁️
                        </button>
                        <button className="btn-icon" title="Kirim Pesan" onClick={() => navigate("/forum")}>
                          💬
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========== SECTION: MANAGEMENT TUGAS ========== */}
        {activeSection === "assignments" && (
          <div className="assignments-section">
            <div className="section-header">
              <h2>📝 Management Tugas</h2>
              <button className="btn-add" onClick={() => alert("Form buat tugas baru")}>
                + Buat Tugas Baru
              </button>
            </div>

            {/* Assignments Table */}
            <div className="content-table">
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Judul Tugas</th>
                    <th>Kelas</th>
                    <th>Deadline</th>
                    <th>Terkumpul</th>
                    <th>Progress</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {ASSIGNMENTS.map((assignment, idx) => {
                    const percentage = Math.round((assignment.submitted / assignment.total) * 100);
                    return (
                      <tr key={assignment.id}>
                        <td>{idx + 1}</td>
                        <td><strong>{assignment.title}</strong></td>
                        <td>{assignment.class}</td>
                        <td>{new Date(assignment.deadline).toLocaleDateString("id-ID")}</td>
                        <td>
                          {assignment.submitted} / {assignment.total}
                        </td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <div style={{
                              flex: 1,
                              height: "8px",
                              background: "#e5e7eb",
                              borderRadius: "999px",
                              overflow: "hidden"
                            }}>
                              <div style={{
                                width: `${percentage}%`,
                                height: "100%",
                                background: percentage >= 70 ? "#10b981" : percentage >= 40 ? "#f59e0b" : "#ef4444",
                                transition: "width 0.3s"
                              }} />
                            </div>
                            <span style={{ fontSize: "12px", fontWeight: 600 }}>{percentage}%</span>
                          </div>
                        </td>
                        <td>
                          <span className="status-badge published">Active</span>
                        </td>
                        <td>
                          <button className="btn-icon" title="Lihat Submission" onClick={() => alert("Lihat semua submission")}>
                            📋
                          </button>
                          <button className="btn-icon" title="Edit" onClick={() => alert("Edit tugas")}>
                            ✏️
                          </button>
                          <button className="btn-icon delete" title="Hapus" onClick={() => alert("Hapus tugas")}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pending Review Section */}
            <div style={{ marginTop: "32px" }}>
              <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>⏳ Menunggu Review</h3>
              <div className="task-list">
                {PENDING_TASKS.map((task) => (
                  <div key={task.id} className="task-item">
                    <div className="task-info">
                      <h3>{task.student} - {task.class}</h3>
                      <p><strong>Tugas:</strong> {task.task}</p>
                      <span className="task-time">
                        Dikumpulkan: {new Date(task.submitted).toLocaleString("id-ID")}
                      </span>
                    </div>
                    <button className="btn-review" onClick={() => alert(`Review & beri nilai untuk ${task.student}`)}>
                      Review & Nilai
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========== SECTION: MATERI & KUIS ========== */}
        {activeSection === "content" && (
          <div className="content-management">
            <div className="section-header">
              <h2>📚 Kelola Materi & Kuis</h2>
              <button className="btn-add" onClick={() => alert(`Form upload ${activeTab}`)}>
                + {activeTab === "materi" ? "Upload Materi" : "Buat Kuis"}
              </button>
            </div>

            {/* Tabs */}
            <div className="tabs">
              <button
                className={`tab-btn ${activeTab === "materi" ? "active" : ""}`}
                onClick={() => setActiveTab("materi")}
              >
                📄 Materi
              </button>
              <button
                className={`tab-btn ${activeTab === "kuis" ? "active" : ""}`}
                onClick={() => setActiveTab("kuis")}
              >
                ✏️ Kuis
              </button>
            </div>

            {/* Materi Table */}
            {activeTab === "materi" && (
              <div className="content-table">
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Judul Materi</th>
                      <th>Tipe</th>
                      <th>Kelas</th>
                      <th>Tanggal</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MATERIALS.map((material, idx) => (
                      <tr key={material.id}>
                        <td>{idx + 1}</td>
                        <td><strong>{material.title}</strong></td>
                        <td>{material.type}</td>
                        <td>{material.class}</td>
                        <td>{new Date(material.date).toLocaleDateString("id-ID")}</td>
                        <td>
                          <span className={`status-badge ${material.status}`}>
                            {material.status === "published" ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td>
                          <button className="btn-icon" title="Lihat" onClick={() => navigate(`/materi/${material.id}`)}>
                            👁️
                          </button>
                          <button className="btn-icon" title="Edit" onClick={() => alert("Edit materi")}>
                            ✏️
                          </button>
                          <button className="btn-icon delete" title="Hapus" onClick={() => alert("Hapus materi")}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Kuis Table */}
            {activeTab === "kuis" && (
              <div className="content-table">
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Judul Kuis</th>
                      <th>Jumlah Soal</th>
                      <th>Durasi (menit)</th>
                      <th>Kelas</th>
                      <th>Tanggal</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {QUIZZES.map((quiz, idx) => (
                      <tr key={quiz.id}>
                        <td>{idx + 1}</td>
                        <td><strong>{quiz.title}</strong></td>
                        <td>{quiz.questions}</td>
                        <td>{quiz.duration}</td>
                        <td>{quiz.class}</td>
                        <td>{new Date(quiz.date).toLocaleDateString("id-ID")}</td>
                        <td>
                          <span className={`status-badge ${quiz.status}`}>
                            {quiz.status === "published" ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td>
                          <button className="btn-icon" title="Lihat" onClick={() => navigate(`/quiz/${quiz.id}`)}>
                            👁️
                          </button>
                          <button className="btn-icon" title="Edit" onClick={() => alert("Edit kuis")}>
                            ✏️
                          </button>
                          <button className="btn-icon" title="Lihat Hasil" onClick={() => alert("Lihat hasil kuis siswa")}>
                            📊
                          </button>
                          <button className="btn-icon delete" title="Hapus" onClick={() => alert("Hapus kuis")}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chat bubble */}
      <div className="chat-bubble" onClick={() => navigate("/forum")}>
        💬
        <div className="chat-badge">5</div>
      </div>

      <Footer />
    </>
  );
}

export default DashboardGuru;
