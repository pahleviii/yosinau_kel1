import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import { useProgress } from "../context/ProgressContext";
import "./MaterialDetailPage.css";

// Data materi
const materialsData = {
  "u1-1": {
    id: "u1-1",
    unit: "UNIT 1",
    title: "Mengenal Kata Benda",
    description:
      "Belajar mengenal dan membedakan kata benda dalam kehidupan sehari-hari seperti nama orang, tempat, dan benda.",
    duration: "20 menit",
    level: "Mudah",
    sections: [
      {
        type: "intro",
        title: "Apa itu Kata Benda?",
        content:
          "Kata benda adalah kata yang digunakan untuk menyebut nama orang, tempat, benda, atau hewan. Kata benda juga disebut nomina.",
      },
      {
        type: "example",
        title: "Contoh Kata Benda",
        items: [
          { label: "Nama Orang", value: "Budi, Ani, Ibu, Ayah" },
          { label: "Nama Tempat", value: "Sekolah, Rumah, Pasar, Taman" },
          { label: "Nama Benda", value: "Buku, Pensil, Meja, Kursi" },
          { label: "Nama Hewan", value: "Kucing, Anjing, Burung, Ikan" },
        ],
      },
      {
        type: "video",
        title: "Video Pembelajaran",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "🎥",
      },
      {
        type: "exercise",
        title: "Latihan Soal Mini",
        questions: [
          {
            question: "Manakah yang termasuk kata benda?",
            options: ["Cantik", "Meja", "Berlari", "Dengan"],
            answer: 1,
          },
          {
            question: "Kata benda untuk nama tempat adalah?",
            options: ["Budi", "Sekolah", "Menulis", "Cepat"],
            answer: 1,
          },
        ],
      },
      {
        type: "summary",
        title: "Rangkuman",
        content:
          "Kata benda adalah kata yang menyebut nama orang, tempat, benda, atau hewan. Kata benda sangat penting dalam membuat kalimat.",
      },
    ],
  },
  "u1-2": {
    id: "u1-2",
    unit: "UNIT 1",
    title: "Kata Kerja dalam Kalimat",
    description:
      "Memahami kata kerja sebagai kata yang menunjukkan aktivitas atau tindakan dalam kalimat.",
    duration: "25 menit",
    level: "Mudah",
    sections: [
      {
        type: "intro",
        title: "Apa itu Kata Kerja?",
        content:
          "Kata kerja adalah kata yang menunjukkan suatu perbuatan atau tindakan. Kata kerja juga disebut verba.",
      },
      {
        type: "example",
        title: "Contoh Kata Kerja",
        items: [
          {
            label: "Kegiatan Sehari-hari",
            value: "Makan, Minum, Tidur, Bangun",
          },
          {
            label: "Kegiatan Belajar",
            value: "Menulis, Membaca, Belajar, Menghitung",
          },
          {
            label: "Kegiatan Olahraga",
            value: "Berlari, Melompat, Berenang, Bermain",
          },
        ],
      },
      {
        type: "video",
        title: "Video Pembelajaran",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "🎥",
      },
      {
        type: "exercise",
        title: "Latihan Soal Mini",
        questions: [
          {
            question: "Manakah yang termasuk kata kerja?",
            options: ["Buku", "Menulis", "Indah", "Di"],
            answer: 1,
          },
        ],
      },
      {
        type: "summary",
        title: "Rangkuman",
        content:
          "Kata kerja menunjukkan perbuatan atau tindakan. Setiap kalimat biasanya memiliki kata kerja.",
      },
    ],
  },
  "u1-3": {
    id: "u1-3",
    unit: "UNIT 1",
    title: "Membaca Nyaring dengan Lafal yang Tepat",
    description:
      "Teknik membaca nyaring dengan intonasi, lafal, dan jeda yang benar.",
    duration: "30 menit",
    level: "Sedang",
    sections: [
      {
        type: "intro",
        title: "Apa itu Membaca Nyaring?",
        content:
          "Membaca nyaring adalah membaca dengan suara yang jelas dan dapat didengar oleh orang lain. Membaca nyaring memerlukan lafal yang tepat dan intonasi yang baik.",
      },
      {
        type: "example",
        title: "Tips Membaca Nyaring",
        items: [
          { label: "Lafal Jelas", value: "Ucapkan setiap kata dengan jelas." },
          {
            label: "Intonasi Tepat",
            value: "Gunakan nada naik turun yang sesuai.",
          },
          {
            label: "Jeda yang Pas",
            value: "Berhenti sejenak di tanda baca.",
          },
        ],
      },
      {
        type: "summary",
        title: "Rangkuman",
        content:
          "Membaca nyaring membutuhkan latihan. Perhatikan lafal, intonasi, dan jeda saat membaca.",
      },
    ],
  },
};

function MaterialDetailPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const contentRef = useRef(null);
  const { getMaterialProgress, updateMaterialProgress, completeMaterial } =
    useProgress();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentExercise, setCurrentExercise] = useState({});
  const [showExerciseFeedback, setShowExerciseFeedback] = useState({});

  const material = materialsData[lessonId];

  // Load saved progress
  useEffect(() => {
    if (lessonId) {
      const savedProgress = getMaterialProgress(lessonId) || {};
      setScrollProgress(savedProgress.percentage || 0);
    }
  }, [lessonId, getMaterialProgress]);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;

      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrolled = scrollTop + windowHeight;

      const percentage = Math.min((scrolled / documentHeight) * 100, 100);
      setScrollProgress(percentage);
      updateMaterialProgress(lessonId, percentage);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lessonId, updateMaterialProgress]);

  const handleMarkComplete = () => {
    completeMaterial(lessonId);
    setScrollProgress(100);
    alert("🎉 Materi berhasil diselesaikan!");
  };

  // Exercise handler
  const handleExerciseAnswer = (
    sectionIndex,
    questionIndex,
    selectedOption
  ) => {
    const key = `${sectionIndex}-${questionIndex}`;

    setCurrentExercise((prev) => ({
      ...prev,
      [key]: selectedOption,
    }));

    const question =
      material.sections[sectionIndex].questions[questionIndex];
    const isCorrect = selectedOption === question.answer;

    setShowExerciseFeedback((prev) => ({
      ...prev,
      [key]: isCorrect,
    }));
  };

  if (!material) {
    return (
      <>
        <MainNavbar />
        <div className="material-detail-page">
          <div className="error-container">
            <h2>Materi tidak ditemukan</h2>
            <p>Materi yang Anda cari tidak tersedia.</p>
            <button
              className="btn-back"
              onClick={() => navigate("/materi")}
            >
              Kembali ke daftar materi
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <MainNavbar />

      <div className="material-detail-page">
        {/* Fixed progress bar */}
        <div className="material-progress-bar-fixed">
          <div
            className="material-progress-fill"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Header */}
        <header className="material-detail-header">
          <div className="container">
            <button
              className="btn-back-header"
              onClick={() => navigate(-1)}
            >
              ← Kembali
            </button>

            <div className="header-content">
              <span className="unit-badge">{material.unit}</span>
              <h1>{material.title}</h1>
              <p>{material.description}</p>

              <div className="header-meta">
                <div className="meta-item">
                  <span role="img" aria-label="Durasi">
                    ⏱
                  </span>
                  <span>{material.duration}</span>
                </div>
                <div className="meta-item">
                  <span role="img" aria-label="Level">
                    🎯
                  </span>
                  <span>Level: {material.level}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main
          className="material-detail-content"
          ref={contentRef}
        >
          <div className="content-wrapper">
            {/* Main article */}
            <article className="content-main">
              {material.sections.map((section, sectionIndex) => (
                <section
                  key={sectionIndex}
                  id={`section-${sectionIndex}`}
                  className="content-section"
                >
                  <h2 className="section-title">{section.title}</h2>

                  {/* INTRO */}
                  {section.type === "intro" && (
                    <div className="section-content">
                      <p>{section.content}</p>
                    </div>
                  )}

                  {/* EXAMPLE */}
                  {section.type === "example" && (
                    <div className="section-content">
                      <p>
                        Perhatikan contoh berikut untuk memahami materi
                        dengan lebih mudah.
                      </p>
                      <div className="example-grid">
                        {section.items.map((item, idx) => (
                          <div className="example-card" key={idx}>
                            <h3>{item.label}</h3>
                            <p>{item.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* VIDEO */}
                  {section.type === "video" && (
                    <div className="section-content">
                      <p>
                        Tonton video pembelajaran berikut untuk memahami materi
                        dengan lebih jelas.
                      </p>
                      <div className="video-wrapper">
                        <div className="video-placeholder">
                          <span className="video-icon">
                            {section.thumbnail || "🎥"}
                          </span>
                          <p>
                            Video pembelajaran akan ditampilkan di sini.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* EXERCISE */}
                  {section.type === "exercise" && (
                    <div className="section-content">
                      <p>
                        Coba kerjakan latihan soal mini berikut untuk
                        menguji pemahamanmu.
                      </p>

                      <div className="exercise-container">
                        {section.questions.map(
                          (question, qIndex) => {
                            const key = `${sectionIndex}-${qIndex}`;
                            const selected = currentExercise[key];
                            const feedback = showExerciseFeedback[key];

                            return (
                              <div
                                className="exercise-question"
                                key={qIndex}
                              >
                                <div className="question-text">
                                  {qIndex + 1}. {question.question}
                                </div>
                                <div className="exercise-options">
                                  {question.options.map(
                                    (option, optIndex) => {
                                      const isCorrectOption =
                                        optIndex === question.answer;
                                      const isSelected =
                                        selected === optIndex;

                                      let cls = "exercise-option";
                                      if (isSelected) {
                                        cls += " selected";
                                      }
                                      if (
                                        feedback !== undefined &&
                                        isCorrectOption
                                      ) {
                                        cls += " correct";
                                      }
                                      if (
                                        feedback !== undefined &&
                                        isSelected &&
                                        !isCorrectOption
                                      ) {
                                        cls += " incorrect";
                                      }

                                      return (
                                        <button
                                          key={optIndex}
                                          className={cls}
                                          onClick={() =>
                                            handleExerciseAnswer(
                                              sectionIndex,
                                              qIndex,
                                              optIndex
                                            )
                                          }
                                          disabled={
                                            feedback !== undefined
                                          }
                                        >
                                          {option}
                                        </button>
                                      );
                                    }
                                  )}
                                </div>

                                {feedback !== undefined && (
                                  <div
                                    className={
                                      "feedback " +
                                      (feedback
                                        ? "correct"
                                        : "incorrect")
                                    }
                                  >
                                    {feedback
                                      ? "Jawaban kamu benar, hebat!"
                                      : "Belum tepat, coba perhatikan lagi materinya ya."}
                                  </div>
                                )}
                              </div>
                            );
                          }
                        )}
                      </div>
                    </div>
                  )}

                  {/* SUMMARY */}
                  {section.type === "summary" && (
                    <div className="section-content">
                      <div className="summary-box">
                        <p>{section.content}</p>
                      </div>
                    </div>
                  )}
                </section>
              ))}

              {/* CTA ke kuis */}
              <div className="content-cta">
                <div className="cta-box">
                  <h3>Siap menguji pemahamanmu?</h3>
                  <p>
                    Kamu telah membaca{" "}
                    {Math.round(scrollProgress)}% dari materi ini.
                    Uji pemahamanmu dengan mengerjakan kuis interaktif!
                  </p>
                  <button
                    className="btn-start-quiz"
                    onClick={() => navigate("/quiz-list")}
                  >
                    ✏️ Kerjakan Kuis
                  </button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="content-sidebar">
              <div className="sidebar-card">
                <h3>Daftar isi</h3>
                <ul className="toc-list">
                  {material.sections.map((section, idx) => (
                    <li className="toc-item" key={idx}>
                      <a href={`#section-${idx}`}>{section.title}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Progres Belajar</h3>
                <div className="progress-circle">
                  <div className="progress-value">
                    {Math.round(scrollProgress)}%
                  </div>
                  <div className="progress-label">Sudah dibaca</div>
                </div>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#6b7280",
                    marginTop: "0.9rem",
                  }}
                >
                  Scroll hingga akhir materi lalu tandai sebagai
                  selesai untuk menyimpan progres belajarmu.
                </p>
                <button
                  className="btn-back"
                  style={{ marginTop: "0.75rem" }}
                  onClick={handleMarkComplete}
                >
                  Tandai Selesai
                </button>
              </div>
            </aside>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default MaterialDetailPage;
