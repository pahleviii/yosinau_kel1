import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ErrorAlert } from "../components/ErrorStates";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.email || !formData.password) {
      setError("Email dan password harus diisi!");
      return;
    }

    setIsLoading(true);

    // ✅ SIMULASI LOGIN - Ganti dengan API call sesungguhnya
    setTimeout(() => {
      // Mock users database
      const mockUsers = [
        {
          email: "siswa@yosinau.com",
          password: "siswa123",
          role: "siswa",
          name: "Dafa Ramadhan",
          id: 1,
        },
        {
          email: "guru@yosinau.com",
          password: "guru123",
          role: "guru",
          name: "Bu Siti",
          id: 2,
        },
        {
          email: "admin@yosinau.com",
          password: "admin123",
          role: "admin",
          name: "Admin Yosinau",
          id: 3,
        },
      ];

      // Find user
      const user = mockUsers.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (!user) {
        setError("Email atau password salah!");
        setIsLoading(false);
        return;
      }

      // ✅ LOGIN SUCCESS - Save to context & localStorage
      login({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      });

      setIsLoading(false);

      // Redirect berdasarkan role
      const from = location.state?.from?.pathname || null;
      
      if (from) {
        // Redirect ke halaman yang user mau akses sebelumnya
        navigate(from, { replace: true });
      } else {
        // Redirect ke dashboard sesuai role
        if (user.role === "siswa") {
          navigate("/dashboard-siswa", { replace: true });
        } else if (user.role === "guru") {
          navigate("/dashboard-guru", { replace: true });
        } else if (user.role === "admin") {
          navigate("/dashboard-admin", { replace: true });
        }
      }
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <div className="brand-logo">Y</div>
            <h1>Yosinau</h1>
          </div>
          <h2>Selamat Datang Kembali! 👋</h2>
          <p>Log in to continue your Indonesian language journey.</p>
          
          {/* ✅ INFO TEST ACCOUNTS */}
          <div style={{ marginTop: "20px", padding: "12px", background: "#EFF6FF", borderRadius: "8px", fontSize: "13px" }}>
            <strong>🔐 Test Accounts:</strong>
            <ul style={{ margin: "8px 0 0", paddingLeft: "20px" }}>
              <li>Siswa: siswa@yosinau.com / siswa123</li>
              <li>Guru: guru@yosinau.com / guru123</li>
              <li>Admin: admin@yosinau.com / admin123</li>
            </ul>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-wrapper">
            <h3>Login to Your Account</h3>

            {error && (
              <ErrorAlert
                message={error}
                type="error"
                onClose={() => setError(null)}
              />
            )}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <Link to="/forgot-password" className="link-forgot-password">
                     Lupa password?
                  </Link>
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" className="btn-login" disabled={isLoading}>
                {isLoading ? "Logging in..." : "Log In"}
              </button>
            </form>

            <div className="login-footer">
              <p>
                Don't have an account?{" "}
                <Link to="/signup" className="signup-link">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
