import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPasswordPage.css";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("❌ Email harus diisi!");
      return;
    }

    setIsLoading(true);

    // TODO: Kirim request ke backend
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="forgot-password-page">
        <div className="forgot-password-container">
          <div className="success-card">
            <div className="success-icon">✅</div>
            <h1>Cek Email Anda!</h1>
            <p>
              Kami telah mengirimkan link reset password ke <strong>{email}</strong>
            </p>
            <p className="instruction">
              Silakan cek inbox atau folder spam Anda. Link akan kadaluarsa dalam 1 jam.
            </p>
            
            <div className="action-buttons">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setEmail("");
                }}
                className="btn-resend"
              >
                📧 Kirim Ulang Email
              </button>
              
              <Link to="/login" className="btn-back-login">
                ← Kembali ke Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-card">
          {/* Icon */}
          <div className="forgot-icon">🔐</div>

          {/* Header */}
          <div className="forgot-header">
            <h1>Lupa Password?</h1>
            <p>
              Masukkan email Anda dan kami akan mengirimkan link untuk reset password.
            </p>
          </div>

          {/* Form */}
          <form className="forgot-form" onSubmit={handleSubmit}>
            <div className="form-group-forgot">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-submit-forgot"
              disabled={isLoading}
            >
              {isLoading ? "⏳ Mengirim..." : "📧 Kirim Link Reset"}
            </button>
          </form>

          {/* Back to Login */}
          <div className="back-to-login">
            <Link to="/login" className="link-back-login">
              ← Kembali ke Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
