import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import "./SettingsPage.css";

function SettingsPage() {
  const navigate = useNavigate();

  // Settings State
  const [settings, setSettings] = useState({
    // Notifikasi
    emailNotif: true,
    pushNotif: true,
    quizReminder: true,
    achievementNotif: true,
    weeklyReport: false,

    // Privasi
    profileVisibility: "public",
    showEmail: false,
    showProgress: true,
    allowMessages: true,

    // Pembelajaran
    language: "id",
    difficulty: "medium",
    autoPlay: false,
    subtitles: true,

    // Tampilan
    theme: "light",
    fontSize: "medium",
    animations: true,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("notifications");

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveSettings = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("✅ Pengaturan berhasil disimpan!");
    }, 1000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("❌ Password baru tidak cocok!");
      return;
    }
    if (passwords.newPassword.length < 8) {
      alert("❌ Password minimal 8 karakter!");
      return;
    }
    alert("✅ Password berhasil diubah!");
    setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleDeleteAccount = () => {
    if (
      window.confirm(
        "⚠️ Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan!"
      )
    ) {
      alert("Akun Anda telah dihapus.");
      // Navigate to landing page or logout
      navigate("/");
    }
  };

  const tabs = [
    { id: "notifications", icon: "🔔", label: "Notifikasi" },
    { id: "privacy", icon: "🔒", label: "Privasi" },
    { id: "learning", icon: "📚", label: "Pembelajaran" },
    { id: "appearance", icon: "🎨", label: "Tampilan" },
    { id: "security", icon: "🛡️", label: "Keamanan" },
    { id: "account", icon: "👤", label: "Akun" },
  ];

  return (
    <>
      <MainNavbar />

      <div className="settings-page">
        <div className="settings-header">
          <h1>⚙️ Pengaturan</h1>
          <p>Kelola preferensi dan pengaturan akun Anda</p>
        </div>

        <div className="settings-container">
          {/* Sidebar Tabs */}
          <div className="settings-sidebar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`settings-tab ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="settings-content">
            {/* NOTIFICATIONS TAB */}
            {activeTab === "notifications" && (
              <div className="settings-section">
                <h2>🔔 Pengaturan Notifikasi</h2>
                <p className="section-desc">
                  Pilih notifikasi mana yang ingin Anda terima
                </p>

                <div className="settings-group">
                  <SettingToggle
                    label="Email Notifikasi"
                    description="Terima notifikasi melalui email"
                    checked={settings.emailNotif}
                    onChange={() => handleToggle("emailNotif")}
                  />
                  <SettingToggle
                    label="Push Notifikasi"
                    description="Terima notifikasi push di perangkat Anda"
                    checked={settings.pushNotif}
                    onChange={() => handleToggle("pushNotif")}
                  />
                  <SettingToggle
                    label="Pengingat Kuis"
                    description="Ingatkan saya tentang kuis yang belum selesai"
                    checked={settings.quizReminder}
                    onChange={() => handleToggle("quizReminder")}
                  />
                  <SettingToggle
                    label="Notifikasi Achievement"
                    description="Tampilkan notifikasi saat mendapat achievement"
                    checked={settings.achievementNotif}
                    onChange={() => handleToggle("achievementNotif")}
                  />
                  <SettingToggle
                    label="Laporan Mingguan"
                    description="Terima ringkasan progress mingguan"
                    checked={settings.weeklyReport}
                    onChange={() => handleToggle("weeklyReport")}
                  />
                </div>
              </div>
            )}

            {/* PRIVACY TAB */}
            {activeTab === "privacy" && (
              <div className="settings-section">
                <h2>🔒 Pengaturan Privasi</h2>
                <p className="section-desc">Kontrol siapa yang dapat melihat informasi Anda</p>

                <div className="settings-group">
                  <SettingSelect
                    label="Visibilitas Profil"
                    description="Siapa yang dapat melihat profil Anda"
                    value={settings.profileVisibility}
                    options={[
                      { value: "public", label: "Publik" },
                      { value: "friends", label: "Teman Saja" },
                      { value: "private", label: "Privat" },
                    ]}
                    onChange={(val) => handleSelectChange("profileVisibility", val)}
                  />
                  <SettingToggle
                    label="Tampilkan Email"
                    description="Tampilkan email di profil publik"
                    checked={settings.showEmail}
                    onChange={() => handleToggle("showEmail")}
                  />
                  <SettingToggle
                    label="Tampilkan Progress"
                    description="Tampilkan progress belajar di profil"
                    checked={settings.showProgress}
                    onChange={() => handleToggle("showProgress")}
                  />
                  <SettingToggle
                    label="Izinkan Pesan"
                    description="Izinkan pengguna lain mengirim pesan"
                    checked={settings.allowMessages}
                    onChange={() => handleToggle("allowMessages")}
                  />
                </div>
              </div>
            )}

            {/* LEARNING TAB */}
            {activeTab === "learning" && (
              <div className="settings-section">
                <h2>📚 Pengaturan Pembelajaran</h2>
                <p className="section-desc">Sesuaikan pengalaman belajar Anda</p>

                <div className="settings-group">
                  <SettingSelect
                    label="Bahasa"
                    description="Pilih bahasa antarmuka"
                    value={settings.language}
                    options={[
                      { value: "id", label: "Bahasa Indonesia" },
                      { value: "en", label: "English" },
                    ]}
                    onChange={(val) => handleSelectChange("language", val)}
                  />
                  <SettingSelect
                    label="Tingkat Kesulitan"
                    description="Tingkat kesulitan materi default"
                    value={settings.difficulty}
                    options={[
                      { value: "easy", label: "Mudah" },
                      { value: "medium", label: "Sedang" },
                      { value: "hard", label: "Sulit" },
                    ]}
                    onChange={(val) => handleSelectChange("difficulty", val)}
                  />
                  <SettingToggle
                    label="Auto-Play Video"
                    description="Putar video otomatis saat membuka materi"
                    checked={settings.autoPlay}
                    onChange={() => handleToggle("autoPlay")}
                  />
                  <SettingToggle
                    label="Subtitle"
                    description="Tampilkan subtitle pada video"
                    checked={settings.subtitles}
                    onChange={() => handleToggle("subtitles")}
                  />
                </div>
              </div>
            )}

            {/* APPEARANCE TAB */}
            {activeTab === "appearance" && (
              <div className="settings-section">
                <h2>🎨 Pengaturan Tampilan</h2>
                <p className="section-desc">Personalisasi tampilan aplikasi</p>

                <div className="settings-group">
                  <SettingSelect
                    label="Tema"
                    description="Pilih tema aplikasi"
                    value={settings.theme}
                    options={[
                      { value: "light", label: "Terang" },
                      { value: "dark", label: "Gelap" },
                      { value: "auto", label: "Otomatis" },
                    ]}
                    onChange={(val) => handleSelectChange("theme", val)}
                  />
                  <SettingSelect
                    label="Ukuran Font"
                    description="Ukuran teks di aplikasi"
                    value={settings.fontSize}
                    options={[
                      { value: "small", label: "Kecil" },
                      { value: "medium", label: "Sedang" },
                      { value: "large", label: "Besar" },
                    ]}
                    onChange={(val) => handleSelectChange("fontSize", val)}
                  />
                  <SettingToggle
                    label="Animasi"
                    description="Aktifkan animasi dan transisi"
                    checked={settings.animations}
                    onChange={() => handleToggle("animations")}
                  />
                </div>
              </div>
            )}

            {/* SECURITY TAB */}
            {activeTab === "security" && (
              <div className="settings-section">
                <h2>🛡️ Keamanan</h2>
                <p className="section-desc">Kelola keamanan akun Anda</p>

                <form onSubmit={handleChangePassword} className="password-form">
                  <div className="form-group">
                    <label>Password Saat Ini</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwords.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Masukkan password saat ini"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Password Baru</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwords.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Minimal 8 karakter"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Konfirmasi Password Baru</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwords.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Ulangi password baru"
                      required
                    />
                  </div>

                  <button type="submit" className="btn-change-password">
                    🔒 Ubah Password
                  </button>
                </form>

                <div className="security-info">
                  <div className="info-card">
                    <div className="info-icon">🔐</div>
                    <div className="info-content">
                      <h4>Two-Factor Authentication</h4>
                      <p>Tingkatkan keamanan akun dengan 2FA</p>
                      <button className="btn-enable-2fa">Aktifkan 2FA</button>
                    </div>
                  </div>

                  <div className="info-card">
                    <div className="info-icon">📱</div>
                    <div className="info-content">
                      <h4>Perangkat Terhubung</h4>
                      <p>Kelola perangkat yang terhubung ke akun Anda</p>
                      <button className="btn-manage-devices">Kelola Perangkat</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ACCOUNT TAB */}
            {activeTab === "account" && (
              <div className="settings-section">
                <h2>👤 Pengaturan Akun</h2>
                <p className="section-desc">Kelola informasi dan data akun Anda</p>

                <div className="account-actions">
                  <div className="action-card">
                    <div className="action-icon">📥</div>
                    <div className="action-content">
                      <h4>Download Data Saya</h4>
                      <p>Download semua data yang terkait dengan akun Anda</p>
                      <button className="btn-download-data">📥 Download Data</button>
                    </div>
                  </div>

                  <div className="action-card">
                    <div className="action-icon">🔄</div>
                    <div className="action-content">
                      <h4>Export Progress</h4>
                      <p>Export laporan progress belajar Anda</p>
                      <button className="btn-export-progress">📊 Export Progress</button>
                    </div>
                  </div>

                  <div className="action-card danger">
                    <div className="action-icon">⚠️</div>
                    <div className="action-content">
                      <h4>Hapus Akun</h4>
                      <p>
                        Hapus akun secara permanen. Tindakan ini tidak dapat dibatalkan.
                      </p>
                      <button className="btn-delete-account" onClick={handleDeleteAccount}>
                        🗑️ Hapus Akun
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            {activeTab !== "security" && activeTab !== "account" && (
              <div className="settings-footer">
                <button
                  className="btn-save-settings"
                  onClick={handleSaveSettings}
                  disabled={isSaving}
                >
                  {isSaving ? "⏳ Menyimpan..." : "✅ Simpan Perubahan"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

// Toggle Component
function SettingToggle({ label, description, checked, onChange }) {
  return (
    <div className="setting-item">
      <div className="setting-info">
        <h4>{label}</h4>
        <p>{description}</p>
      </div>
      <label className="toggle-switch">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );
}

// Select Component
function SettingSelect({ label, description, value, options, onChange }) {
  return (
    <div className="setting-item">
      <div className="setting-info">
        <h4>{label}</h4>
        <p>{description}</p>
      </div>
      <select
        className="setting-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SettingsPage;
