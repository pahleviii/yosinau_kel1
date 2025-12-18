import React from "react";
import { useNavigate } from "react-router-dom";
import "./ArticlesPage.css";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";

const articles = [
  {
    id: 1,
    category: "Tips Belajar",
    title: "5 Cara Efektif Meningkatkan Kemampuan Membaca Anak SD",
    excerpt:
      "Membaca adalah fondasi penting dalam pembelajaran. Temukan strategi yang terbukti efektif untuk meningkatkan kemampuan membaca anak.",
    author: "Dr. Sarah Wijaya",
    date: "5 Des 2025",
    readTime: "5 menit",
  },
  {
    id: 2,
    category: "Metode Pengajaran",
    title: "Pembelajaran Berbasis Gamifikasi untuk Anak Kelas 3 SD",
    excerpt:
      "Gamifikasi membuat belajar lebih menyenangkan. Pelajari bagaimana menerapkan teknik ini dalam pembelajaran Bahasa Indonesia.",
    author: "Budi Santoso, M.Pd",
    date: "3 Des 2025",
    readTime: "7 menit",
  },
  {
    id: 3,
    category: "Literasi",
    title: "Pentingnya Literasi Sejak Dini untuk Perkembangan Anak",
    excerpt:
      "Literasi tidak hanya tentang membaca dan menulis. Ketahui mengapa literasi sangat penting bagi masa depan anak.",
    author: "Prof. Ani Rahayu",
    date: "1 Des 2025",
    readTime: "6 menit",
  },
  {
    id: 4,
    category: "Teknologi",
    title: "Memanfaatkan Teknologi dalam Pembelajaran Bahasa Indonesia",
    excerpt:
      "Platform digital memberikan peluang baru dalam pembelajaran. Simak bagaimana teknologi dapat membantu proses belajar.",
    author: "Reza Prasetyo",
    date: "28 Nov 2025",
    readTime: "8 menit",
  },
  {
    id: 5,
    category: "Psikologi Anak",
    title: "Memahami Gaya Belajar Anak untuk Hasil Maksimal",
    excerpt:
      "Setiap anak memiliki gaya belajar yang berbeda. Kenali dan manfaatkan gaya belajar anak untuk hasil pembelajaran yang optimal.",
    author: "Dr. Linda Kusuma",
    date: "25 Nov 2025",
    readTime: "6 menit",
  },
  {
    id: 6,
    category: "Orang Tua",
    title: "Peran Orang Tua dalam Mendukung Pembelajaran Anak",
    excerpt:
      "Keterlibatan orang tua sangat penting dalam kesuksesan belajar anak. Pelajari cara efektif mendampingi anak belajar di rumah.",
    author: "Siti Nurhaliza, S.Psi",
    date: "22 Nov 2025",
    readTime: "5 menit",
  },
];

function ArticlesPage() {
  const navigate = useNavigate();

  const handleReadArticle = (articleId) => {
    navigate(`/artikel/${articleId}`);
  };

  return (
    <div className="articles-page">
      <MainNavbar />

      {/* Header */}
      <header className="articles-header">
        <div className="articles-container">
          <div className="articles-hero">
            <span className="articles-badge">📚 Artikel Edukatif</span>
            <h1 className="articles-title">
              Artikel Pembelajaran Bahasa Indonesia
            </h1>
            <p className="articles-subtitle">
              Temukan tips, strategi, dan wawasan terkini seputar pembelajaran
              Bahasa Indonesia untuk anak SD dari para ahli pendidikan.
            </p>
          </div>

          {/* Filter */}
          <div className="articles-filter">
            <div className="filter-search-bar">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Cari artikel..." />
            </div>
            <select className="filter-select">
              <option>Semua Kategori</option>
              <option>Tips Belajar</option>
              <option>Metode Pengajaran</option>
              <option>Literasi</option>
              <option>Teknologi</option>
              <option>Psikologi Anak</option>
              <option>Orang Tua</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="articles-main">
        <div className="articles-container">
          <div className="articles-grid">
            {articles.map((article) => (
              <div key={article.id} className="article-card">
                {/* Image Placeholder */}
                <div className="article-image-placeholder"></div>

                {/* Content */}
                <div className="article-content">
                  <span className="article-category">{article.category}</span>
                  <h2 className="article-title">{article.title}</h2>
                  <p className="article-excerpt">{article.excerpt}</p>

                  {/* Meta */}
                  <div className="article-meta">
                    <span>✍️ {article.author}</span>
                    <span>📅 {article.date}</span>
                    <span>⏱️ {article.readTime}</span>
                  </div>

                  {/* Button */}
                  <button
                    className="article-read-btn"
                    onClick={() => handleReadArticle(article.id)}
                  >
                    Baca Selengkapnya →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="articles-load-more">
            <button className="btn-load-more">Muat Lebih Banyak</button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ArticlesPage;
