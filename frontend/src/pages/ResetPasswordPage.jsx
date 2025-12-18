import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./ResetPasswordPage.css";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token"); // Token dari URL query

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.newPassword || !formData.confirmPassword) {
      alert("❌ Semua field harus diisi!");
      return;
    }

    if (formData.newPassword.length < 6) {
      alert("❌ Password minimal 6 karakter!");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      alert("❌ Password tidak cocok!");
      return;
    }

    setIsLoading(true);

    // TODO: Kirim request ke backend dengan token
    setTimeout(() => {
      setIsLoading(false);
      alert("✅ Password berhasil direset!\nSilakan login dengan password baru.");
      navigate("/login");
    }, 1500);
  };

  // Cek apakah token valid
  if (!token) {
    return (
      <div className="reset-password-page">
        <div className="reset-password-container">
          <div className="error-card">
            <div className="error-icon">❌</div>
            <h1>Link Tidak Valid</h1>
            <p>Link reset password tidak ditemukan atau sudah kadaluarsa.</p>
            <button
              onClick={() => navigate("/forgot-password")}
              className="btn-try-again"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="reset-password-page">
      <div className="reset-password-container">
        <div className="reset-password-card">
          {/* Icon */}
          <div className="reset-icon">🔑</div>

          {/* Header */}
          <div className="reset-header">
            <h1>Reset Password</h1>
            <p>Masukkan password baru Anda. Pastikan password kuat dan mudah diingat.</p>
          </div>

          {/* Form */}
          <form className="reset-form" onSubmit={handleSubmit}>
            <div className="form-group-reset">
              <label htmlFor="newPassword">Password Baru *</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="newPassword"
                  name="newPassword"
                  placeholder="Minimal 6 karakter"
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="btn-toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <div className="form-group-reset">
              <label htmlFor="confirmPassword">Konfirmasi Password Baru *</label>
              <input
                type={showPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Ketik ulang password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password Strength Indicator */}
            {formData.newPassword && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div
                    className={`strength-fill ${
                      formData.newPassword.length >= 8
                        ? "strong"
                        : formData.newPassword.length >= 6
                        ? "medium"
                        : "weak"
                    }`}
                    style={{
                      width:
                        formData.newPassword.length >= 8
                          ? "100%"
                          : formData.newPassword.length >= 6
                          ? "66%"
                          : "33%",
                    }}
                  />
                </div>
                <span className="strength-text">
                  {formData.newPassword.length >= 8
                    ? "✅ Password kuat"
                    : formData.newPassword.length >= 6
                    ? "⚠️ Password sedang"
                    : "❌ Password lemah"}
                </span>
              </div>
            )}

            <button
              type="submit"
              className="btn-submit-reset"
              disabled={isLoading}
            >
              {isLoading ? "⏳ Menyimpan..." : "🔒 Reset Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordPage;
