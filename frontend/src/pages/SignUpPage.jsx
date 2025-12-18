import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SignUpPage.css";

function SignUpPage() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "siswa", // ✅ Default role
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.fullName || !formData.email || !formData.username || !formData.password) {
      alert("❌ Semua field harus diisi!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("❌ Password tidak cocok!");
      return;
    }

    if (formData.password.length < 6) {
      alert("❌ Password minimal 6 karakter!");
      return;
    }

    if (!formData.agreeTerms) {
      alert("❌ Anda harus menyetujui Syarat & Ketentuan");
      return;
    }

    // TODO: Kirim ke backend API
    console.log("Sign up data:", formData);
    
    alert(`✅ Akun ${formData.role} berhasil dibuat!\nSilakan login.`);
    navigate("/login");
  };

  return (
    <div className="signup-page">
      {/* Left Side - Form */}
      <div className="signup-left">
        <div className="signup-form-container">
          {/* Header */}
          <div className="signup-header">
            <h1>📚 Buat Akun Yosinau</h1>
            <p>Mulai perjalanan belajar Bahasa Indonesia yang menyenangkan!</p>
          </div>

          {/* Social Sign Up (Optional) */}
          <div className="social-signup">
            <button type="button" className="btn-social-signup btn-google-signup">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Daftar dengan Google
            </button>

            <button type="button" className="btn-social-signup btn-facebook-signup">
              <svg width="20" height="20" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Daftar dengan Facebook
            </button>
          </div>

          <div className="divider-signup">atau daftar dengan email</div>

          {/* Sign Up Form */}
          <form className="signup-form" onSubmit={handleSubmit}>
            {/* ✅ ROLE SELECTION */}
            <div className="form-group-signup">
              <label htmlFor="role">Daftar Sebagai *</label>
              <div className="role-selection">
                <label className={`role-card ${formData.role === "siswa" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="role"
                    value="siswa"
                    checked={formData.role === "siswa"}
                    onChange={handleChange}
                  />
                  <div className="role-icon">👨‍🎓</div>
                  <div className="role-label">Siswa</div>
                </label>

                <label className={`role-card ${formData.role === "guru" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="role"
                    value="guru"
                    checked={formData.role === "guru"}
                    onChange={handleChange}
                  />
                  <div className="role-icon">👨‍🏫</div>
                  <div className="role-label">Guru</div>
                </label>

                <label className={`role-card ${formData.role === "admin" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="role"
                    value="admin"
                    checked={formData.role === "admin"}
                    onChange={handleChange}
                  />
                  <div className="role-icon">👨‍💼</div>
                  <div className="role-label">Admin</div>
                </label>
              </div>
            </div>

            <div className="form-group-signup">
              <label htmlFor="fullName">Nama Lengkap *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Masukkan nama lengkap"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-signup">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-signup">
              <label htmlFor="username">Username *</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Pilih username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-signup">
              <label htmlFor="password">Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Minimal 6 karakter"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-signup">
              <label htmlFor="confirmPassword">Konfirmasi Password *</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Ketik ulang password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <label className="terms-checkbox">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <span>
                Saya setuju dengan{" "}
                <a href="/terms" className="link-terms">
                  Syarat & Ketentuan
                </a>{" "}
                dan{" "}
                <a href="/privacy" className="link-terms">
                  Kebijakan Privasi
                </a>
              </span>
            </label>

            <button type="submit" className="btn-signup">
              🚀 Daftar Sekarang
            </button>
          </form>

          <div className="login-link">
            Sudah punya akun?{" "}
            <Link to="/login" className="link-login">
              Masuk di sini
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="signup-right">
        <div className="signup-image-overlay"></div>
      </div>
    </div>
  );
}

export default SignUpPage;
