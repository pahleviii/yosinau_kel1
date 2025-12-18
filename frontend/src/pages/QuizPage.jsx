import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./QuizPage.css";
import { useProgress } from "../context/ProgressContext"; // ✅ TAMBAH INI

function QuizPage() {
  const navigate = useNavigate();
  const { saveQuizResult } = useProgress(); // ✅ TAMBAH INI

  // Data kuis dummy - nanti bisa dari API
  const quizData = {
    title: "Kuis Kata Benda dan Kata Kerja",
    totalQuestions: 10,
    timeLimit: null, // null = tidak ada batas waktu
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "Manakah yang termasuk kata benda?",
        options: ["Berlari", "Meja", "Cantik", "Dengan"],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Kata kerja yang tepat untuk melengkapi kalimat 'Adik ... nasi goreng' adalah?",
        options: ["Makan", "Makanan", "Makan-makanan", "Memakan"],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "Perhatikan gambar! Apa nama benda ini?",
        options: ["Buku", "Pensil", "Penghapus", "Penggaris"],
        correctAnswer: 0,
        image: "📚",
      },
      {
        id: 4,
        type: "fill-blank",
        question: "Ibu ... sayur di dapur. (membeli / memasak)",
        correctAnswer: "memasak",
        image: null,
      },
      {
        id: 5,
        type: "multiple-choice",
        question: "Manakah kalimat yang menggunakan kata benda dengan benar?",
        options: [
          "Ayah pergi ke pasar",
          "Ayah pergi ke cepat",
          "Ayah pergi ke cantik",
          "Ayah pergi ke berlari",
        ],
        correctAnswer: 0,
        image: null,
      },
    ],
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswer = (answer) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answer,
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    // Hitung skor
    let correctCount = 0;
    quizData.questions.forEach((question, index) => {
      if (question.type === "multiple-choice") {
        if (answers[index] === question.correctAnswer) {
          correctCount++;
        }
      } else if (question.type === "fill-blank") {
        if (
          answers[index]?.toLowerCase().trim() ===
          question.correctAnswer.toLowerCase().trim()
        ) {
          correctCount++;
        }
      }
    });

    const finalScore = Math.round(
      (correctCount / quizData.questions.length) * 100
    );
    saveQuizResult("quiz-1", finalScore);
    setScore(finalScore);
    setShowResult(true);
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setScore(0);
    setTimeElapsed(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const question = quizData.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizData.questions.length) * 100;

  if (showResult) {
    return (
      <div className="quiz-page">
        <div className="quiz-result-container">
          <div className="result-card">
            <div className="result-icon">
              {score >= 80 ? "🎉" : score >= 60 ? "👍" : "💪"}
            </div>
            <h1>Kuis Selesai!</h1>
            <div className="result-score">
              <div className="score-circle">
                <span className="score-value">{score}</span>
                <span className="score-label">/ 100</span>
              </div>
            </div>
            <div className="result-stats">
              <div className="stat-item">
                <span className="stat-label">Jawaban Benar</span>
                <span className="stat-value">
                  {Math.round((score / 100) * quizData.questions.length)} /{" "}
                  {quizData.questions.length}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Waktu Pengerjaan</span>
                <span className="stat-value">{formatTime(timeElapsed)}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Poin Diperoleh</span>
                <span className="stat-value">+{score} poin</span>
              </div>
            </div>
            <div className="result-message">
              {score >= 80 && (
                <p className="message-excellent">
                  🌟 Luar biasa! Kamu sangat memahami materi ini!
                </p>
              )}
              {score >= 60 && score < 80 && (
                <p className="message-good">
                  👏 Bagus! Terus belajar untuk hasil yang lebih baik!
                </p>
              )}
              {score < 60 && (
                <p className="message-improve">
                  💪 Jangan menyerah! Coba ulangi kuis atau pelajari materinya
                  lagi.
                </p>
              )}
            </div>
            <div className="result-actions">
              <button className="btn-retake" onClick={handleRetake}>
                🔄 Ulangi Kuis
              </button>
              <button
                className="btn-back-material"
                onClick={() => navigate("/materi")}
              >
                📚 Kembali ke Materi
              </button>
              <button
                className="btn-leaderboard"
                onClick={() => navigate("/leaderboard")}
              >
                🏆 Lihat Peringkat
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        {/* Header */}
        <div className="quiz-header">
          <div className="quiz-info">
            <h1>{quizData.title}</h1>
            <p>
              Pertanyaan {currentQuestion + 1} dari {quizData.questions.length}
            </p>
          </div>
          <div className="quiz-timer">
            <span className="timer-icon">⏱️</span>
            <span className="timer-value">{formatTime(timeElapsed)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="quiz-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="progress-text">{Math.round(progress)}%</span>
        </div>

        {/* Question Card */}
        <div className="question-card">
          <div className="question-number">Soal {currentQuestion + 1}</div>
          {question.image && (
            <div className="question-image">{question.image}</div>
          )}
          <h2 className="question-text">{question.question}</h2>

          {/* Multiple Choice */}
          {question.type === "multiple-choice" && (
            <div className="options-list">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  className={`option-btn ${
                    answers[currentQuestion] === index ? "selected" : ""
                  }`}
                  onClick={() => handleAnswer(index)}
                >
                  <span className="option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="option-text">{option}</span>
                  {answers[currentQuestion] === index && (
                    <span className="check-icon">✓</span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Fill in the Blank */}
          {question.type === "fill-blank" && (
            <div className="fill-blank-input">
              <input
                type="text"
                placeholder="Ketik jawabanmu di sini..."
                value={answers[currentQuestion] || ""}
                onChange={(e) => handleAnswer(e.target.value)}
                className="answer-input"
              />
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="quiz-navigation">
          <button
            className="btn-nav btn-previous"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            ← Sebelumnya
          </button>

          {currentQuestion < quizData.questions.length - 1 ? (
            <button className="btn-nav btn-next" onClick={handleNext}>
              Selanjutnya →
            </button>
          ) : (
            <button className="btn-nav btn-submit" onClick={handleSubmit}>
              ✓ Selesai & Lihat Nilai
            </button>
          )}
        </div>

        {/* Question Navigator */}
        <div className="question-navigator">
          <p>Navigasi Soal:</p>
          <div className="nav-dots">
            {quizData.questions.map((_, index) => (
              <button
                key={index}
                className={`nav-dot ${
                  index === currentQuestion ? "active" : ""
                } ${answers[index] !== undefined ? "answered" : ""}`}
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
