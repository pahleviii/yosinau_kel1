import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
      <MainNavbar />

      <div className="landing-page">
        <main>
          {/* ========== HERO SECTION ========== */}
          <section className="section hero">
            <div className="container">
              <div className="hero-content">
                <div className="hero-left">
                  <div className="hero-badge">
                    ✨ Platform Belajar Bahasa Indonesia Kelas 3 SD
                  </div>
                  <h1 className="hero-title">
                    Belajar Bahasa Indonesia jadi{" "}
                    <span style={{ color: "#2563eb" }}>lebih seru</span> dan
                    interaktif.
                  </h1>
                  <p className="hero-subtitle">
                    Platform pembelajaran interaktif untuk siswa kelas 3 SD
                    dengan materi lengkap, kuis seru, dan sistem gamifikasi
                    yang memotivasi.
                  </p>

                  {/* ✅ UPDATE: Button ke Quiz List */}
                  <div className="hero-actions">
                    <Link to="/signup" className="btn-primary">
                      Mulai Belajar Sekarang
                    </Link>
                    <Link to="/quiz-list" className="btn-secondary">
                      Kerjakan Kuis
                    </Link>
                  </div>

                  {/* ✅ UPDATE: Stats dengan info kuis */}
                  <div className="hero-stats">
                    <div className="stat-item">
                      <span className="stat-number">30+</span>
                      <span className="stat-label">Materi interaktif</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">50+</span>
                      <span className="stat-label">Soal kuis interaktif</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">3</span>
                      <span className="stat-label">
                        Peran: Guru, Siswa, Orang Tua
                      </span>
                    </div>
                  </div>

                  <div className="hero-feature-cards">
                    <div className="feature-card">
                      <h3>Konten interaktif lengkap</h3>
                      <p>
                        Teks, gambar, audio, dan video dirancang khusus untuk
                        siswa kelas 3 SD.
                      </p>
                    </div>
                    <div className="feature-card">
                      <h3>Kuis & umpan balik otomatis</h3>
                      <p>
                        Kuis dengan penilaian instan dan umpan balik real-time
                        untuk setiap jawaban.
                      </p>
                    </div>
                    <div className="feature-card">
                      <h3>Pantau progres belajar</h3>
                      <p>
                        Guru dan orang tua dapat memantau perkembangan belajar
                        dengan laporan yang mudah dipahami.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="hero-right">
                  <div className="hero-image-card">
                    <div
                      className="placeholder-image"
                      style={{ padding: "1.5rem", color: "white" }}
                    >
                      <h3 style={{ marginBottom: "0.6rem" }}>
                        Dashboard Belajar Siswa
                      </h3>
                      <p style={{ fontSize: "0.85rem", opacity: 0.9 }}>
                        Lihat progres, materi terakhir dibaca, dan kuis yang
                        perlu diselesaikan dalam satu tampilan.
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                          gap: "0.6rem",
                          marginTop: "1rem",
                        }}
                      >
                        <div
                          style={{
                            background: "rgba(15,23,42,0.25)",
                            borderRadius: "0.8rem",
                            padding: "0.7rem",
                          }}
                        >
                          <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>
                            Materi selesai
                          </div>
                          <div style={{ fontWeight: 700 }}>12/30</div>
                        </div>
                        <div
                          style={{
                            background: "rgba(15,23,42,0.25)",
                            borderRadius: "0.8rem",
                            padding: "0.7rem",
                          }}
                        >
                          <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>
                            Rata-rata nilai
                          </div>
                          <div style={{ fontWeight: 700 }}>87%</div>
                        </div>
                        <div
                          style={{
                            background: "rgba(15,23,42,0.25)",
                            borderRadius: "0.8rem",
                            padding: "0.7rem",
                          }}
                        >
                          <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>
                            Badge dikumpulkan
                          </div>
                          <div style={{ fontWeight: 700 }}>8</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ========== METODE BELAJAR ========== */}
          <section className="section section-method">
            <div className="container">
              <div className="section-method-content">
                <div>
                  <h2>Metode belajar yang menyenangkan</h2>
                  <p>
                    Yosinau menggunakan pendekatan pembelajaran yang dirancang
                    untuk meningkatkan pemahaman dan retensi materi Bahasa
                    Indonesia pada siswa kelas 3 SD.
                  </p>
                  <ul className="method-list">
                    <li>
                      Materi singkat dengan contoh yang dekat dengan dunia
                      siswa.
                    </li>
                    <li>Kuis interaktif dengan umpan balik langsung.</li>
                    <li>Latihan bertahap dari mudah ke menantang.</li>
                    <li>
                      Visualisasi progres yang memotivasi siswa untuk terus
                      belajar.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="bar-chart">
                    <div className="bar-item">
                      <div className="bar bar-1" />
                      <div className="bar-label">Minggu 1</div>
                    </div>
                    <div className="bar-item">
                      <div className="bar bar-2" />
                      <div className="bar-label">Minggu 2</div>
                    </div>
                    <div className="bar-item">
                      <div className="bar bar-3" />
                      <div className="bar-label">Minggu 3</div>
                    </div>
                    <div className="bar-item">
                      <div className="bar bar-4" />
                      <div className="bar-label">Minggu 4</div>
                    </div>
                  </div>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#6b7280",
                      marginTop: "0.75rem",
                      textAlign: "center",
                    }}
                  >
                    Lihat bagaimana perkembangan pemahaman siswa dari waktu ke
                    waktu melalui visualisasi yang sederhana dan informatif.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ========== PROGRES MINGGUAN ========== */}
          <section className="section section-progress">
            <div className="container">
              <h2>Progres belajar minggu ini</h2>
              <p>
                Pantau kemajuan materi yang telah dipelajari siswa dan target
                yang perlu dicapai minggu ini.
              </p>

              <div className="bar-chart bar-chart-progress">
                <div className="bar-item">
                  <div className="bar bar-2" />
                  <div className="bar-label">Materi dibaca</div>
                </div>
                <div className="bar-item">
                  <div className="bar bar-3" />
                  <div className="bar-label">Kuis dikerjakan</div>
                </div>
                <div className="bar-item">
                  <div className="bar bar-1" />
                  <div className="bar-label">Tugas dikumpulkan</div>
                </div>
              </div>
            </div>
          </section>

          {/* ========== MATERI & KUIS POPULER ========== */}
          <section className="section section-popular">
            <div className="container">
              <div className="section-header">
                <h2>Materi & Kuis yang populer</h2>
                <p>
                  Materi dan kuis yang paling sering diakses oleh siswa kelas 3
                  SD, lengkap dengan contoh dan latihan.
                </p>
              </div>

              {/* ✅ UPDATE: Tambah card kuis di sini */}
              <div className="card-row">
                <div className="material-card">
                  <div className="material-tag">Kosakata</div>
                  <h3>Kata Benda dan Kata Kerja</h3>
                  <p>
                    Belajar kata-kata umum yang sering digunakan sehari-hari.
                  </p>
                  <Link to="/materi" className="btn-link">
                    Lihat materi →
                  </Link>
                </div>

                <div className="material-card">
                  <div className="material-tag">Menulis</div>
                  <h3>Menyusun Kalimat Sederhana</h3>
                  <p>Latihan menyusun kalimat yang baik dan benar.</p>
                  <Link to="/materi" className="btn-link">
                    Mulai belajar →
                  </Link>
                </div>

                {/* ✅ NEW: Card Kuis */}
                <div className="material-card">
                  <div className="material-tag">Kuis Interaktif</div>
                  <h3>Latihan Soal & Kuis</h3>
                  <p>
                    Uji pemahamanmu dengan berbagai kuis interaktif yang seru
                    dan menyenangkan.
                  </p>
                  <Link to="/quiz-list" className="btn-link">
                    Lihat daftar kuis →
                  </Link>
                </div>
              </div>

              <div className="section-actions">
                <Link to="/materi" className="btn-outline">
                  Lihat Semua Materi
                </Link>
              </div>
            </div>
          </section>

          {/* ========== LAPORAN & AKTIVITAS ========== */}
          <section className="section section-report">
            <div className="container">
              <h2>Laporan belajar & aktivitas</h2>
              <p>
                Pantau hasil belajar dan aktivitas siswa dengan ringkas melalui
                laporan visual.
              </p>

              <div className="report-grid">
                <div className="report-card">
                  <h3>Ringkasan performa siswa</h3>
                  <div className="report-content">
                    <div className="report-circle">
                      <div className="report-circle-inner">
                        <span className="report-percent">82%</span>
                      </div>
                    </div>
                    <div className="report-info">
                      <ul>
                        <li>Kemajuan materi minggu ini.</li>
                        <li>Rata-rata skor kuis meningkat.</li>
                        <li>
                          Target minggu ini tercapai oleh sebagian besar siswa.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="activity-card">
                  <h3>Aktivitas terbaru</h3>
                  <ul className="activity-list">
                    <li>📝 Budi menyelesaikan kuis "Kata Benda".</li>
                    <li>📚 Ani membaca materi "Membaca Nyaring".</li>
                    <li>✍️ Dafa mengumpulkan tugas menulis paragraf.</li>
                    <li>📊 Guru Sri melihat laporan kelas 3A.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ========== LEADERBOARD ========== */}
          <section className="section section-leaderboard">
            <div className="container">
              <h2>Leaderboard siswa aktif</h2>
              <p>
                Siswa dengan pencapaian terbaik minggu ini berdasarkan skor kuis
                dan konsistensi belajar.
              </p>

              <div className="leaderboard">
                <div className="leaderboard-item">
                  <div className="leaderboard-rank">1</div>
                  <div className="leaderboard-name">Dafa</div>
                  <div className="leaderboard-score">Rata-rata skor 95%</div>
                </div>
                <div className="leaderboard-item">
                  <div className="leaderboard-rank">2</div>
                  <div className="leaderboard-name">Ani</div>
                  <div className="leaderboard-score">Rata-rata skor 92%</div>
                </div>
                <div className="leaderboard-item">
                  <div className="leaderboard-rank">3</div>
                  <div className="leaderboard-name">Budi</div>
                  <div className="leaderboard-score">Rata-rata skor 88%</div>
                </div>
              </div>
            </div>
          </section>

          {/* ========== ARTIKEL ========== */}
          <section className="section section-articles">
            <div className="container">
              <div className="section-header">
                <h2>Artikel untuk guru & orang tua</h2>
                <p>
                  Baca artikel menarik seputar pembelajaran Bahasa Indonesia dan
                  literasi anak.
                </p>
              </div>

              <div className="card-row">
                <article className="article-card">
                  <div className="article-body">
                    <h3>
                      Cara efektif mengajar Bahasa Indonesia untuk anak SD
                    </h3>
                    <p>
                      Tips praktis untuk membuat pelajaran Bahasa Indonesia
                      menjadi lebih menyenangkan dan mudah diingat.
                    </p>
                    <Link to="/artikel" className="btn-link">
                      Baca artikel →
                    </Link>
                  </div>
                </article>

                <article className="article-card">
                  <div className="article-body">
                    <h3>
                      Strategi untuk meningkatkan minat membaca pada anak
                    </h3>
                    <p>
                      Bangun kebiasaan membaca sejak dini dengan aktivitas yang
                      dekat dengan kehidupan sehari-hari.
                    </p>
                    <Link to="/artikel" className="btn-link">
                      Lihat selengkapnya →
                    </Link>
                  </div>
                </article>

                <article className="article-card">
                  <div className="article-body">
                    <h3>
                      Mengapa literasi penting untuk perkembangan anak
                    </h3>
                    <p>
                      Memahami peran kemampuan membaca dan menulis dalam
                      perkembangan kognitif dan sosial anak.
                    </p>
                    <Link to="/artikel" className="btn-link">
                      Jelajahi artikel →
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ========== FEEDBACK FORM ========== */}
          <section className="section section-feedback">
            <div className="container">
              <h2>Bantu kami meningkatkan Yosinau</h2>
              <p>
                Bantu kami meningkatkan Yosinau dengan memberikan masukan terbaik
                dari pengalamanmu menggunakan platform ini.
              </p>

              <form className="feedback-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nama</label>
                    <input type="text" placeholder="Nama lengkap" />
                  </div>
                  <div className="form-group">
                    <label>Peran</label>
                    <input
                      type="text"
                      placeholder="Guru / Siswa / Orang Tua"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Masukan</label>
                  <textarea
                    rows={4}
                    placeholder="Ceritakan pengalamanmu menggunakan Yosinau..."
                  />
                </div>
                <div className="form-submit">
                  <button type="submit" className="btn-primary">
                    Kirim Masukan
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* ========== TESTIMONIAL ========== */}
          <section className="section section-testimonial">
            <div className="container">
              <h2>Testimoni pengguna</h2>
              <p>
                Testimoni dari guru, siswa, dan orang tua yang sudah menggunakan
                Yosinau.
              </p>

              <div className="card-row">
                <div className="testimonial-card">
                  <p>
                    "Sejak memakai Yosinau, siswa saya lebih semangat mengikuti
                    pelajaran Bahasa Indonesia dan nilai mereka meningkat."
                  </p>
                  <span className="testimonial-name">Bu Sari, Guru Kelas 3</span>
                </div>
                <div className="testimonial-card">
                  <p>
                    "Belajar jadi seperti main game. Saya suka mengumpulkan
                    badge dan melihat progres belajar saya."
                  </p>
                  <span className="testimonial-name">Dafa, Siswa</span>
                </div>
                <div className="testimonial-card">
                  <p>
                    "Sebagai orang tua, saya bisa memantau perkembangan belajar
                    anak dengan mudah lewat laporan di Yosinau."
                  </p>
                  <span className="testimonial-name">Pak Andi, Orang Tua</span>
                </div>
              </div>
            </div>
          </section>

          {/* ========== ABOUT & TEAM ========== */}
          <section className="section section-about">
            <div className="container">
              <div className="about-intro">
                <div className="about-icon">📘</div>
                <h2>Tentang Yosinau</h2>
                <p>
                  Yosinau dikembangkan untuk mendukung pembelajaran Bahasa
                  Indonesia kelas 3 SD melalui materi interaktif, kuis otomatis,
                  dan laporan belajar yang mudah dipahami oleh guru, siswa, dan
                  orang tua.
                </p>
              </div>

              <div className="about-stats">
                <div className="about-stat">
                  <span className="about-number">3+</span>
                  <span className="about-label">Unit materi</span>
                </div>
                <div className="about-stat">
                  <span className="about-number">50+</span>
                  <span className="about-label">Soal kuis</span>
                </div>
                <div className="about-stat">
                  <span className="about-number">6</span>
                  <span className="about-label">Anggota tim</span>
                </div>
              </div>

              <h3 className="team-title">Tim Pengembang</h3>
              <div className="team-grid">
                <div className="team-card">
                  <div className="team-initial">PL</div>
                  <h4>Project Leader</h4>
                  <p>Mengatur arah pengembangan dan koordinasi tim.</p>
                </div>
                <div className="team-card">
                  <div className="team-initial">SA</div>
                  <h4>System Analyst</h4>
                  <p>Menganalisis kebutuhan sistem dan alur pengguna.</p>
                </div>
                <div className="team-card">
                  <div className="team-initial">BE</div>
                  <h4>Backend Developer</h4>
                  <p>Mengelola server, database, dan API.</p>
                </div>
                <div className="team-card">
                  <div className="team-initial">FE</div>
                  <h4>Frontend Developer</h4>
                  <p>Membangun tampilan antarmuka yang interaktif.</p>
                </div>
                <div className="team-card">
                  <div className="team-initial">UX</div>
                  <h4>UI/UX Designer</h4>
                  <p>Merancang pengalaman belajar yang nyaman.</p>
                </div>
                <div className="team-card">
                  <div className="team-initial">QA</div>
                  <h4>QA Tester</h4>
                  <p>Memastikan fitur berjalan dengan baik dan stabil.</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default LandingPage;
