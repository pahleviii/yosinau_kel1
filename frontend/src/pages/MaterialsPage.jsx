import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import Pagination from "../components/Pagination";
import { LoadingState, EmptyState } from "../components/ErrorStates";
import { useProgress } from "../context/ProgressContext"; // ✅ TAMBAH
import "./MaterialsPage.css";

// ✅ MAPPING ID UNIT KE LESSON ID
const UNIT_TO_LESSON_ID = {
  1: "u1-1", // Pengenalan Kata Benda
  2: "u1-2", // Kata Kerja Dasar
  3: "u1-3", // Kalimat Aktif dan Pasif (akan dibuat)
  4: "u1-3", // Membaca Nyaring -> pakai u1-3 sementara
  5: "u1-1", // Memahami Bacaan -> pakai u1-1 sementara
  6: "u1-2", // Menulis Paragraf -> pakai u1-2 sementara
};

// Mock Data
const MOCK_DATA = {
  units: [
    {
      id: 1,
      category: "Tata Bahasa",
      title: "Mengenal Kata Benda",
      level: "Mudah",
      status: "Selesai",
      lessons: [
        { id: 1, name: "Apa itu Kata Benda?", desc: "Memahami konsep dasar kata benda", duration: "15 menit" },
        { id: 2, name: "Jenis-jenis Kata Benda", desc: "Kata benda umum, khusus, konkret & abstrak", duration: "20 menit" },
        { id: 3, name: "Menggunakan Kata Benda dalam Kalimat", desc: "Praktik menulis kalimat dengan kata benda", duration: "25 menit" },
      ],
    },
    {
      id: 2,
      category: "Tata Bahasa",
      title: "Kata Kerja dalam Kalimat",
      level: "Mudah",
      status: "Berlangsung",
      lessons: [
        { id: 4, name: "Pengenalan Kata Kerja", desc: "Memahami fungsi kata kerja", duration: "18 menit" },
        { id: 5, name: "Kata Kerja Transitif & Intransitif", desc: "Perbedaan dan cara penggunaan", duration: "22 menit" },
      ],
    },
    {
      id: 3,
      category: "Tata Bahasa",
      title: "Kalimat Aktif dan Pasif",
      level: "Sedang",
      status: "Belum Mulai",
      lessons: [
        { id: 6, name: "Memahami Kalimat Aktif", desc: "Struktur dan ciri kalimat aktif", duration: "20 menit" },
        { id: 7, name: "Memahami Kalimat Pasif", desc: "Struktur dan ciri kalimat pasif", duration: "20 menit" },
        { id: 8, name: "Mengubah Aktif ke Pasif", desc: "Latihan konversi kalimat", duration: "30 menit" },
      ],
    },
    {
      id: 4,
      category: "Membaca",
      title: "Membaca Nyaring dengan Lafal yang Tepat",
      level: "Mudah",
      status: "Selesai",
      lessons: [
        { id: 9, name: "Teknik Membaca Nyaring", desc: "Intonasi, artikulasi, dan pelafalan", duration: "25 menit" },
        { id: 10, name: "Praktik Membaca Teks Pendek", desc: "Latihan membaca dengan benar", duration: "30 menit" },
      ],
    },
    {
      id: 5,
      category: "Membaca",
      title: "Memahami Bacaan",
      level: "Sedang",
      status: "Berlangsung",
      lessons: [
        { id: 11, name: "Menemukan Ide Pokok", desc: "Teknik menemukan gagasan utama", duration: "20 menit" },
        { id: 12, name: "Inferensi dalam Bacaan", desc: "Membaca di antara baris", duration: "25 menit" },
      ],
    },
    {
      id: 6,
      category: "Menulis",
      title: "Menulis Paragraf",
      level: "Sedang",
      status: "Belum Mulai",
      lessons: [
        { id: 13, name: "Struktur Paragraf", desc: "Kalimat utama dan penjelas", duration: "20 menit" },
        { id: 14, name: "Kohesi dan Koherensi", desc: "Membuat paragraf yang padu", duration: "30 menit" },
      ],
    },
  ],
};

function MaterialsPage() {
  const navigate = useNavigate();
  const { getMaterialProgress } = useProgress(); // ✅ TAMBAH

  // State
  const [isLoading, setIsLoading] = useState(true);
  const [allUnits] = useState(MOCK_DATA.units);
  const [filteredUnits, setFilteredUnits] = useState(MOCK_DATA.units);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedLevel, setSelectedLevel] = useState("Semua");
  const [sortBy, setSortBy] = useState("terbaru");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Simulate loading
  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  // Filter & Sort Logic
  useEffect(() => {
    let result = [...allUnits];

    // Search
    if (searchTerm) {
      result = result.filter(
        (unit) =>
          unit.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          unit.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "Semua") {
      result = result.filter((unit) => unit.category === selectedCategory);
    }

    // Filter by level
    if (selectedLevel !== "Semua") {
      result = result.filter((unit) => unit.level === selectedLevel);
    }

    // Sort
    switch (sortBy) {
      case "terlama":
        result.reverse();
        break;
      case "judul-az":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "judul-za":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default: // terbaru
        break;
    }

    setFilteredUnits(result);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedLevel, sortBy, allUnits]);

  // Pagination
  const totalPages = Math.ceil(filteredUnits.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentUnits = filteredUnits.slice(startIndex, startIndex + itemsPerPage);

  // ✅ Calculate progress dari ProgressContext
  const calculateProgress = () => {
    const availableLessonIds = Object.values(UNIT_TO_LESSON_ID);
    const completed = availableLessonIds.filter((id) => {
      const progress = getMaterialProgress(id);
      return progress.completed;
    }).length;

    return Math.round((completed / availableLessonIds.length) * 100);
  };

  const progressPercent = calculateProgress();

  // ✅ Handle Start Lesson (PERBAIKAN UTAMA)
  const handleStartLesson = (unitId) => {
    const lessonId = UNIT_TO_LESSON_ID[unitId];
    
    if (lessonId) {
      navigate(`/materi/${lessonId}`);
    } else {
      alert("⚠️ Detail materi untuk unit ini sedang dalam pengembangan.");
    }
  };

  // ✅ Get unit status based on progress
  const getUnitStatus = (unitId) => {
    const lessonId = UNIT_TO_LESSON_ID[unitId];
    if (!lessonId) return "Belum Mulai";

    const progress = getMaterialProgress(lessonId);
    
    if (progress.completed) return "Selesai";
    if (progress.percentage > 0 && progress.percentage < 100) return "Berlangsung";
    return "Belum Mulai";
  };

  if (isLoading) {
    return (
      <>
        <MainNavbar />
        <LoadingState message="Memuat materi..." />
        <Footer />
      </>
    );
  }

  return (
    <>
      <MainNavbar />

      <div className="materials-page">
        <div className="mp-container">
          {/* HEADER */}
          <header className="materials-header">
            <div className="materials-header-top">
              <div className="materials-title-block">
                <h1 className="materials-title">📚 Materi Pembelajaran</h1>
                <p className="materials-subtitle">
                  Jelajahi berbagai materi untuk meningkatkan kemampuan Bahasa Indonesia
                </p>
              </div>

              <div className="materials-progress">
                <div className="progress-label">
                  <span>Progress Kamu</span>
                  <strong>{progressPercent}%</strong>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
            </div>

            {/* FILTER ROW */}
            <div className="materials-filter-row">
              <div className="filter-search">
                <span className="filter-search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Cari materi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="filter-selects">
                <div className="filter-group">
                  <label className="filter-label">Kategori</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="Semua">Semua</option>
                    <option value="Tata Bahasa">Tata Bahasa</option>
                    <option value="Membaca">Membaca</option>
                    <option value="Menulis">Menulis</option>
                    <option value="Kosakata">Kosakata</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Tingkat</label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                  >
                    <option value="Semua">Semua</option>
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Urutkan</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="terbaru">Terbaru</option>
                    <option value="terlama">Terlama</option>
                    <option value="judul-az">Judul (A-Z)</option>
                    <option value="judul-za">Judul (Z-A)</option>
                  </select>
                </div>
              </div>
            </div>
          </header>

          {/* MAIN CONTENT */}
          <main className="materials-main">
            {/* Materials Grid */}
            <section className="materials-grid-section">
              {currentUnits.length === 0 ? (
                <EmptyState
                  icon="🔍"
                  title="Tidak Ada Materi"
                  description="Tidak ada materi yang cocok dengan pencarian atau filter Anda."
                  actionLabel="Reset Filter"
                  onAction={() => {
                    setSearchTerm("");
                    setSelectedCategory("Semua");
                    setSelectedLevel("Semua");
                  }}
                />
              ) : (
                <div className="materials-grid">
                  {currentUnits.map((unit) => {
                    const lessonId = UNIT_TO_LESSON_ID[unit.id];
                    const progress = lessonId ? getMaterialProgress(lessonId) : { percentage: 0, completed: false };
                    const status = getUnitStatus(unit.id);

                    return (
                      <article key={unit.id} className="materials-card">
                        <header className="materials-card-header">
                          <span className="materials-icon-badge">📖</span>
                          <span
                            className={`materials-status-pill ${
                              status === "Selesai"
                                ? "status-done"
                                : status === "Berlangsung"
                                ? "status-progress"
                                : "status-pending"
                            }`}
                          >
                            {status === "Selesai" ? "✓ Selesai" : status}
                          </span>
                        </header>

                        <p className="materials-unit">{unit.category}</p>
                        <h3 className="materials-card-title">{unit.title}</h3>
                        <p className="materials-card-desc">
                          {unit.lessons.length} pelajaran •{" "}
                          {unit.lessons.reduce((acc, l) => acc + parseInt(l.duration), 0)} menit
                        </p>

                        {/* ✅ Progress Bar untuk setiap card */}
                        {progress.percentage > 0 && (
                          <div className="card-progress">
                            <div className="card-progress-bar">
                              <div
                                className="card-progress-fill"
                                style={{ width: `${progress.percentage}%` }}
                              />
                            </div>
                            <span className="card-progress-text">{Math.round(progress.percentage)}%</span>
                          </div>
                        )}

                        <div className="materials-meta">
                          <span className="meta-item">
                            ⏱️ {unit.lessons[0]?.duration || "15 menit"}
                          </span>
                          <span className={`meta-item level-${unit.level.toLowerCase()}`}>
                            📊 {unit.level}
                          </span>
                        </div>

                        {/* ✅ TOMBOL DENGAN HANDLER YANG BENAR */}
                        <button
                          className="materials-card-cta"
                          onClick={() => handleStartLesson(unit.id)}
                        >
                          {status === "Selesai"
                            ? "🔄 Ulangi Materi"
                            : status === "Berlangsung"
                            ? "▶️ Lanjutkan"
                            : "🚀 Mulai Belajar"}
                        </button>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Pagination */}
              {filteredUnits.length > itemsPerPage && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredUnits.length}
                />
              )}
            </section>

            {/* Weekly Task Section */}
            <section className="materials-weekly-section">
              <div className="mp-container">
                <div className="weekly-card">
                  <h2 className="weekly-title">
                    📝 Tugas Mingguan <span className="weekly-icon">🎯</span>
                  </h2>
                  <p className="weekly-subtitle">
                    Setelah mempelajari materi, saatnya mengerjakan tugas untuk memperdalam
                    pemahamanmu!
                  </p>
                  <ul className="weekly-list">
                    <li>📌 Buat kalimat menggunakan 5 kata benda</li>
                    <li>📌 Tulis cerita pendek tentang kegiatan sehari-hari</li>
                    <li>📌 Rekam audio membaca nyaring dengan lafal yang tepat</li>
                  </ul>
                  <button
                    className="weekly-upload-btn"
                    onClick={() => navigate("/upload-tugas")}
                  >
                    📤 Upload Tugas Sekarang
                  </button>
                </div>
              </div>
            </section>

            {/* Quiz Section */}
            <section className="materials-quiz-section">
              <div className="mp-container">
                <div className="quiz-card">
                  <h2 className="quiz-title">🎯 Kuis Interaktif</h2>
                  <p className="quiz-subtitle">
                    Uji pemahamanmu dengan mengerjakan kuis interaktif
                  </p>
                  <ul className="quiz-points">
                    <li>✅ 10 soal pilihan ganda</li>
                    <li>✅ Waktu pengerjaan fleksibel</li>
                    <li>✅ Hasil langsung setelah selesai</li>
                    <li>✅ Dapatkan poin dan badge!</li>
                  </ul>
                  <button
                    className="quiz-start-btn"
                    onClick={() => navigate("/kuis")}
                  >
                    🚀 Mulai Kuis
                  </button>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default MaterialsPage;
