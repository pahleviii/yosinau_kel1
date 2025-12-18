import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import { LoadingState } from "../components/ErrorStates";
import "./ProfilePage.css";

function ProfilePage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showChangePhoto, setShowChangePhoto] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Mock user data (nanti diganti dengan data dari API)
  const [userData, setUserData] = useState({
    name: "Dafa Satria Maulana",
    email: "siswa@yosinau.com",
    phone: "081234567890",
    role: "Siswa",
    class: "XII IPA 1",
    school: "SMA Negeri 1 Jakarta",
    address: "Jl. Merdeka No. 123, Jakarta Pusat",
    bio: "Saya seorang siswa yang antusias belajar matematika dan sains. Hobi saya adalah membaca dan bermain musik.",
    dateOfBirth: "2007-05-15",
    gender: "Laki-laki",
    joinDate: "2024-01-15",
  });

  const [formData, setFormData] = useState({ ...userData });

  // Stats data
  const stats = [
    { icon: "📚", label: "Materi Selesai", value: "24/30" },
    { icon: "🎯", label: "Quiz Diselesaikan", value: "18" },
    { icon: "⭐", label: "Total Poin", value: "2,450" },
    { icon: "🔥", label: "Streak Hari Ini", value: "7 Hari" },
  ];

  // Achievements data
  const achievements = [
    { id: 1, icon: "🏆", name: "First Step", desc: "Menyelesaikan materi pertama" },
    { id: 2, icon: "🎯", name: "Quiz Master", desc: "10 quiz sempurna" },
    { id: 3, icon: "🔥", name: "Week Warrior", desc: "7 hari berturut-turut" },
    { id: 4, icon: "⭐", name: "Point Collector", desc: "Kumpulkan 2000 poin" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setUserData({ ...formData });
      setIsEditing(false);
      setIsSaving(false);
      alert("✅ Profil berhasil diperbarui!");
    }, 1500);
  };

  const handleCancel = () => {
    setFormData({ ...userData });
    setIsEditing(false);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Handle photo upload (nanti integrate dengan backend)
      console.log("Selected file:", file);
      setShowChangePhoto(false);
      alert("✅ Foto profil berhasil diubah!");
    }
  };

  if (isLoading) {
    return (
      <>
        <MainNavbar />
        <LoadingState message="Memuat profil..." />
        <Footer />
      </>
    );
  }

  return (
    <>
      <MainNavbar />

      <div className="profile-page">
        {/* Header Section */}
        <div className="profile-header">
          <div className="profile-cover"></div>
          <div className="profile-info-section">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                {userData.name.charAt(0).toUpperCase()}
              </div>
              <button
                className="change-photo-btn"
                onClick={() => setShowChangePhoto(!showChangePhoto)}
              >
                📷
              </button>
              {showChangePhoto && (
                <div className="photo-upload-dropdown">
                  <label className="photo-upload-option">
                    📁 Upload Foto
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      style={{ display: "none" }}
                    />
                  </label>
                  <button className="photo-upload-option">🗑️ Hapus Foto</button>
                </div>
              )}
            </div>

            <div className="profile-header-info">
              <h1>{userData.name}</h1>
              <p className="profile-role">
                <span className="role-badge">{userData.role}</span>
                {userData.class && <span className="class-badge">{userData.class}</span>}
              </p>
              <p className="profile-join-date">
                📅 Bergabung sejak {new Date(userData.joinDate).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <div className="profile-actions">
              {!isEditing ? (
                <button className="btn-edit-profile" onClick={() => setIsEditing(true)}>
                  ✏️ Edit Profil
                </button>
              ) : (
                <>
                  <button className="btn-save-profile" onClick={handleSave} disabled={isSaving}>
                    {isSaving ? "⏳ Menyimpan..." : "✅ Simpan"}
                  </button>
                  <button className="btn-cancel-profile" onClick={handleCancel}>
                    ❌ Batal
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="profile-stats">
          {stats.map((stat, idx) => (
            <div key={idx} className="profile-stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="profile-content">
          {/* Left: Personal Info */}
          <div className="profile-section">
            <h2>Informasi Pribadi</h2>
            <div className="profile-form">
              <div className="form-group">
                <label>📧 Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                ) : (
                  <p>{userData.email}</p>
                )}
              </div>

              <div className="form-group">
                <label>📱 Nomor Telepon</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                ) : (
                  <p>{userData.phone}</p>
                )}
              </div>

              <div className="form-group">
                <label>🎂 Tanggal Lahir</label>
                {isEditing ? (
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                  />
                ) : (
                  <p>
                    {new Date(userData.dateOfBirth).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label>👤 Jenis Kelamin</label>
                {isEditing ? (
                  <select name="gender" value={formData.gender} onChange={handleInputChange}>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                ) : (
                  <p>{userData.gender}</p>
                )}
              </div>

              <div className="form-group">
                <label>🏫 Sekolah</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="school"
                    value={formData.school}
                    onChange={handleInputChange}
                  />
                ) : (
                  <p>{userData.school}</p>
                )}
              </div>

              <div className="form-group">
                <label>📍 Alamat</label>
                {isEditing ? (
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows="3"
                  />
                ) : (
                  <p>{userData.address}</p>
                )}
              </div>

              <div className="form-group">
                <label>✍️ Bio</label>
                {isEditing ? (
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows="4"
                    placeholder="Ceritakan tentang diri Anda..."
                  />
                ) : (
                  <p>{userData.bio}</p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Achievements & Activity */}
          <div className="profile-sidebar">
            {/* Achievements */}
            <div className="profile-section">
              <h2>🏆 Achievement Terbaru</h2>
              <div className="achievements-list">
                {achievements.map((ach) => (
                  <div key={ach.id} className="achievement-item">
                    <div className="achievement-icon">{ach.icon}</div>
                    <div className="achievement-info">
                      <h4>{ach.name}</h4>
                      <p>{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-view-all" onClick={() => navigate("/achievements")}>
                Lihat Semua →
              </button>
            </div>

            {/* Quick Actions */}
            <div className="profile-section">
              <h2>⚡ Quick Actions</h2>
              <div className="quick-actions">
                <button className="quick-action-btn" onClick={() => navigate("/settings")}>
                  ⚙️ Pengaturan
                </button>
                <button className="quick-action-btn" onClick={() => navigate("/upload-tugas")}>
                  📤 Upload Tugas
                </button>
                <button className="quick-action-btn" onClick={() => navigate("/leaderboard")}>
                  🏆 Leaderboard
                </button>
                <button className="quick-action-btn" onClick={() => navigate("/materi")}>
                  📚 Materi Belajar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProfilePage;
