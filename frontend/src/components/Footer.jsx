import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        {/* Brand & Social */}
        <div className="footer-brand-col">
          <div className="footer-logo">
            <div className="logo-circle">Y</div>
            <span className="logo-text">Yosinau</span>
          </div>
          <p className="footer-text">
            Platform pembelajaran Bahasa Indonesia yang interaktif dan
            menyenangkan untuk siswa kelas 3 SD. Ayo belajar dengan cara yang
            lebih seru!
          </p>
          <div className="footer-social">
            <span className="social-dot"></span>
            <span className="social-dot"></span>
            <span className="social-dot"></span>
            <span className="social-dot"></span>
          </div>
        </div>

        {/* Navigasi */}
        <div className="footer-col">
          <h4>Navigasi</h4>
          <a href="/">Beranda</a>
          <a href="/materi">Materi</a>
          <a href="/artikel">Artikel</a>
          <a href="/dashboard-siswa">Dashboard Siswa</a>
          <a href="/dashboard-guru">Dashboard Guru</a>
          <a href="/dashboard-admin">Dashboard Admin</a>
        </div>

        {/* Sumber Belajar */}
        <div className="footer-col">
          <h4>Sumber Belajar</h4>
          <a href="/materi">Materi Pembelajaran</a>
          <a href="/kuis">Kuis Interaktif</a>
          <a href="/artikel">Artikel Edukatif</a>
          <a href="/panduan">Panduan Penggunaan</a>
          <a href="/faq">FAQ</a>
        </div>

        {/* Dukungan */}
        <div className="footer-col">
          <h4>Dukungan</h4>
          <a href="/bantuan">Pusat Bantuan</a>
          <a href="/kontak">Hubungi Kami</a>
          <a href="/kebijakan">Kebijakan Privasi</a>
          <a href="/syarat">Syarat & Ketentuan</a>
          <a href="/tentang">Tentang Kami</a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <p>© 2025 Yosinau. Dikembangkan dengan ❤️ untuk pendidikan Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
