import React from "react";
import { useNavigate } from "react-router-dom";
import "./ErrorStates.css";

// 404 - Page Not Found
export function Error404() {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">🔍</div>
        <div className="error-code">404</div>
        <h1 className="error-title">Halaman Tidak Ditemukan</h1>
        <p className="error-description">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <div className="error-actions">
          <button className="btn-primary" onClick={() => navigate("/")}>
            🏠 Kembali ke Beranda
          </button>
          <button className="btn-secondary" onClick={() => navigate(-1)}>
            ← Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

// 500 - Server Error
export function Error500() {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">⚠️</div>
        <div className="error-code">500</div>
        <h1 className="error-title">Terjadi Kesalahan Server</h1>
        <p className="error-description">
          Maaf, terjadi kesalahan pada server kami. Tim kami sedang memperbaikinya.
        </p>
        <div className="error-actions">
          <button className="btn-primary" onClick={() => window.location.reload()}>
            🔄 Muat Ulang
          </button>
          <button className="btn-secondary" onClick={() => navigate("/")}>
            🏠 Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}

// 403 - Permission Denied
export function Error403() {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">🚫</div>
        <div className="error-code">403</div>
        <h1 className="error-title">Akses Ditolak</h1>
        <p className="error-description">
          Anda tidak memiliki izin untuk mengakses halaman ini.
        </p>
        <div className="error-actions">
          <button className="btn-primary" onClick={() => navigate("/login")}>
            🔐 Login
          </button>
          <button className="btn-secondary" onClick={() => navigate("/")}>
            🏠 Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}

// Network Error
export function NetworkError({ onRetry }) {
  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">📡</div>
        <div className="error-code">ERR_NETWORK</div>
        <h1 className="error-title">Tidak Ada Koneksi Internet</h1>
        <p className="error-description">
          Periksa koneksi internet Anda dan coba lagi.
        </p>
        <div className="error-actions">
          <button className="btn-primary" onClick={onRetry || (() => window.location.reload())}>
            🔄 Coba Lagi
          </button>
        </div>
      </div>
    </div>
  );
}

// Empty State - No Data
export function EmptyState({ icon = "📭", title, description, actionLabel, onAction }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h2 className="empty-title">{title || "Tidak Ada Data"}</h2>
      <p className="empty-description">
        {description || "Belum ada data untuk ditampilkan."}
      </p>
      {actionLabel && onAction && (
        <button className="btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// Loading State
export function LoadingState({ message = "Memuat data..." }) {
  return (
    <div className="loading-state">
      <div className="spinner-large"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}

// Error Alert (Inline)
export function ErrorAlert({ message, onClose, type = "error" }) {
  return (
    <div className={`error-alert ${type}`}>
      <div className="alert-icon">
        {type === "error" && "❌"}
        {type === "warning" && "⚠️"}
        {type === "info" && "ℹ️"}
      </div>
      <div className="alert-content">
        <p className="alert-message">{message}</p>
      </div>
      {onClose && (
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
}

// Form Validation Error
export function FormError({ message }) {
  if (!message) return null;
  return (
    <div className="form-error">
      <span className="form-error-icon">⚠️</span>
      <span className="form-error-text">{message}</span>
    </div>
  );
}

// Success State
export function SuccessState({ icon = "✅", title, description, actionLabel, onAction }) {
  return (
    <div className="success-state">
      <div className="success-icon">{icon}</div>
      <h2 className="success-title">{title || "Berhasil!"}</h2>
      <p className="success-description">
        {description || "Operasi berhasil dilakukan."}
      </p>
      {actionLabel && onAction && (
        <button className="btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

// Maintenance Mode
export function MaintenanceMode() {
  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">🔧</div>
        <div className="error-code">MAINTENANCE</div>
        <h1 className="error-title">Sedang Dalam Pemeliharaan</h1>
        <p className="error-description">
          Kami sedang melakukan pemeliharaan sistem. Mohon kembali beberapa saat lagi.
        </p>
        <div className="maintenance-info">
          <p>⏰ Estimasi waktu: 30 menit</p>
        </div>
      </div>
    </div>
  );
}

// Coming Soon
export function ComingSoon() {
  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">🚀</div>
        <h1 className="error-title">Segera Hadir!</h1>
        <p className="error-description">
          Fitur ini sedang dalam pengembangan dan akan segera tersedia.
        </p>
      </div>
    </div>
  );
}

export default {
  Error404,
  Error500,
  Error403,
  NetworkError,
  EmptyState,
  LoadingState,
  ErrorAlert,
  FormError,
  SuccessState,
  MaintenanceMode,
  ComingSoon,
};
