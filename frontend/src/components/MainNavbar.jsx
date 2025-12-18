import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./MainNavbar.css";

function MainNavbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Yakin ingin logout?")) {
      logout();
      setShowDropdown(false);
      setShowMobileMenu(false);
      navigate("/login");
    }
  };

  const closeMobileMenu = () => {
    setShowMobileMenu(false);
  };

  const getDashboardPath = () => {
    if (user?.role === "siswa") return "/dashboard-siswa";
    if (user?.role === "guru") return "/dashboard-guru";
    if (user?.role === "admin") return "/dashboard-admin";
    return "/";
  };

  const renderRoleLabel = () => {
    if (user?.role === "siswa") return "👨🎓 Siswa";
    if (user?.role === "guru") return "👨🏫 Guru";
    if (user?.role === "admin") return "👨💼 Admin";
    return "Pengguna";
  };

  const initial = user?.name?.[0]?.toUpperCase() || "U";

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <div className="logo-circle">Y</div>
          <div className="logo-text">Yosinau</div>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className={`mobile-menu-toggle ${showMobileMenu ? "active" : ""}`}
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          aria-expanded={showMobileMenu}
          aria-label={showMobileMenu ? "Tutup menu" : "Buka menu"}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        {/* Navigation Links (desktop & mobile) */}
        <div
          className={`navbar-links ${showMobileMenu ? "mobile-open" : ""}`}
          aria-hidden={!showMobileMenu}
        >
          {/* Main nav links */}
          <Link
            to="/"
            className="nav-link"
            onClick={closeMobileMenu}
          >
            <span className="nav-icon">🏠</span>
            <span>Beranda</span>
          </Link>

          <Link
            to="/materi"
            className="nav-link"
            onClick={closeMobileMenu}
          >
            <span className="nav-icon">📚</span>
            <span>Materi</span>
          </Link>

          <Link
            to="/artikel"
            className="nav-link"
            onClick={closeMobileMenu}
          >
            <span className="nav-icon">📰</span>
            <span>Artikel</span>
          </Link>

          <Link
            to="/quiz-list"
            className="nav-link"
            onClick={closeMobileMenu}
          >
            <span className="nav-icon">✏️</span>
            <span>Kuis</span>
          </Link>

          {/* Conditional Dashboard link in nav */}
          {isAuthenticated() && (
            <Link
              to={getDashboardPath()}
              className="nav-link"
              onClick={closeMobileMenu}
            >
              <span className="nav-icon">📊</span>
              <span>Dashboard</span>
            </Link>
          )}

          {/* Mobile-only user section */}
          {isAuthenticated() && (
            <div className="mobile-user-section">
              <div className="mobile-user-info">
                <div className="mobile-user-avatar">{initial}</div>
                <div className="mobile-user-details">
                  <div className="mobile-user-name">{user?.name}</div>
                  <div className="mobile-user-email">{user?.email}</div>
                </div>
              </div>

              <button
                className="mobile-menu-item"
                onClick={() => {
                  navigate(getDashboardPath());
                  closeMobileMenu();
                }}
              >
                <span role="img" aria-label="Dashboard">
                  📊
                </span>
                <span>Dashboard</span>
              </button>

              <button
                className="mobile-menu-item"
                onClick={() => {
                  navigate("/profile");
                  closeMobileMenu();
                }}
              >
                <span role="img" aria-label="Profil">
                  👤
                </span>
                <span>Profil Saya</span>
              </button>

              <button
                className="mobile-menu-item"
                onClick={() => {
                  navigate("/settings");
                  closeMobileMenu();
                }}
              >
                <span role="img" aria-label="Pengaturan">
                  ⚙️
                </span>
                <span>Pengaturan</span>
              </button>

              <button
                className="mobile-menu-item logout"
                onClick={handleLogout}
              >
                <span role="img" aria-label="Logout">
                  🚪
                </span>
                <span>Logout</span>
              </button>
            </div>
          )}

          {/* Mobile-only login button */}
          {!isAuthenticated() && (
            <Link
              to="/login"
              className="mobile-login-btn"
              onClick={closeMobileMenu}
            >
              Masuk
            </Link>
          )}
        </div>

        {/* Right section (desktop only) */}
        <div className="navbar-right desktop-only">
          {isAuthenticated() ? (
            <div className="user-menu-wrapper">
              <button
                className="user-btn"
                onClick={() => setShowDropdown(!showDropdown)}
                aria-expanded={showDropdown}
                aria-label="Menu pengguna"
                aria-haspopup="true"
              >
                <div className="user-avatar">{initial}</div>
                <div className="user-name">{user?.name}</div>
                <span className="dropdown-arrow">▾</span>
              </button>

              {showDropdown && (
                <>
                  <div
                    className="dropdown-overlay"
                    onClick={() => setShowDropdown(false)}
                    aria-hidden="true"
                  />
                  <div className="user-dropdown" role="menu">
                    {/* User info */}
                    <div className="dropdown-user-info">
                      <div className="dropdown-avatar">{initial}</div>
                      <div className="dropdown-user-details">
                        <div className="dropdown-user-name">
                          {user?.name}
                        </div>
                        <div className="dropdown-user-email">
                          {user?.email}
                        </div>
                        <div className="dropdown-user-role">
                          {renderRoleLabel()}
                        </div>
                      </div>
                    </div>

                    <div className="dropdown-divider" />

                    {/* Menu items */}
                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate(getDashboardPath());
                        setShowDropdown(false);
                      }}
                      role="menuitem"
                    >
                      <span className="dropdown-item-icon">📊</span>
                      <span>Dashboard</span>
                    </button>

                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/profile");
                        setShowDropdown(false);
                      }}
                      role="menuitem"
                    >
                      <span className="dropdown-item-icon">👤</span>
                      <span>Profil Saya</span>
                    </button>

                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/settings");
                        setShowDropdown(false);
                      }}
                      role="menuitem"
                    >
                      <span className="dropdown-item-icon">⚙️</span>
                      <span>Pengaturan</span>
                    </button>

                    <div className="dropdown-divider" />

                    <button
                      className="dropdown-item logout-btn"
                      onClick={handleLogout}
                      role="menuitem"
                    >
                      <span className="dropdown-item-icon">🚪</span>
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link to="/login" className="login-btn">
              Masuk
            </Link>
          )}
        </div>
      </div>

      {/* Mobile menu overlay */}
      {showMobileMenu && (
        <div
          className="mobile-menu-overlay"
          onClick={closeMobileMenu}
        />
      )}
    </nav>
  );
}

export default MainNavbar;
