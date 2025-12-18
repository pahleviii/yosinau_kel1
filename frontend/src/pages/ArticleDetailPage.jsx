import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import CommentSection from "../components/CommentSection";
import "./ArticleDetailPage.css";

// Data artikel lengkap
const articlesDetailData = {
  1: {
    id: 1,
    category: "Tips Belajar",
    title: "5 Cara Efektif Meningkatkan Kemampuan Membaca Anak SD",
    excerpt:
      "Membaca adalah fondasi penting dalam pembelajaran. Temukan strategi yang terbukti efektif untuk meningkatkan kemampuan membaca anak.",
    author: "Dr. Sarah Wijaya",
    role: "Guru",
    date: "5 Des 2025",
    readTime: "5 menit",
    views: 1249,
    likes: 89,
    avatarInitial: "S",
    coverImage: "📚",
    content: [
      {
        type: "paragraph",
        text: "Membaca adalah keterampilan fundamental yang menjadi dasar dari seluruh proses pembelajaran. Untuk anak kelas 3 SD, fase ini adalah momen krusial dimana mereka mulai transisi dari 'belajar membaca' menjadi 'membaca untuk belajar'. Berikut adalah lima cara efektif yang telah terbukti meningkatkan kemampuan membaca anak SD.",
      },
      {
        type: "heading",
        text: "1. Membaca Bersama Setiap Hari",
      },
      {
        type: "paragraph",
        text: "Luangkan waktu minimal 15-20 menit setiap hari untuk membaca bersama anak. Biarkan anak memilih buku yang mereka sukai. Kegiatan ini tidak hanya meningkatkan kemampuan membaca, tetapi juga mempererat hubungan orang tua dan anak.",
      },
      {
        type: "heading",
        text: "2. Gunakan Teknik Membaca Nyaring",
      },
      {
        type: "paragraph",
        text: "Membaca nyaring membantu anak memahami intonasi, jeda, dan ekspresi dalam membaca. Minta anak untuk membaca dengan suara yang jelas, dan berikan contoh cara membaca dengan ekspresi yang tepat.",
      },
      {
        type: "quote",
        text: "Membaca nyaring bukan hanya tentang volume suara, tetapi tentang memahami makna dan menyampaikannya dengan jelas.",
        author: "Dr. Sarah Wijaya",
      },
      {
        type: "heading",
        text: "3. Buat Sudut Baca yang Nyaman",
      },
      {
        type: "paragraph",
        text: "Ciptakan ruang khusus yang nyaman untuk membaca di rumah. Lengkapi dengan bantal, cahaya yang cukup, dan koleksi buku yang menarik. Lingkungan yang nyaman membuat anak lebih termotivasi untuk membaca.",
      },
      {
        type: "heading",
        text: "4. Diskusikan Isi Bacaan",
      },
      {
        type: "paragraph",
        text: "Setelah membaca, ajak anak berdiskusi tentang isi cerita. Tanyakan tokoh favorit mereka, bagian yang paling menarik, atau apa yang mereka pelajari. Ini melatih pemahaman membaca dan kemampuan berpikir kritis.",
      },
      {
        type: "heading",
        text: "5. Berikan Contoh sebagai Pembaca",
      },
      {
        type: "paragraph",
        text: "Anak belajar dari apa yang mereka lihat. Tunjukkan bahwa membaca adalah kegiatan yang menyenangkan dengan membaca buku, koran, atau majalah di depan mereka. Anak akan meniru kebiasaan baik orang tua.",
      },
      {
        type: "summary",
        text: "Kunci utama meningkatkan kemampuan membaca adalah konsistensi dan menciptakan pengalaman membaca yang menyenangkan. Dengan menerapkan kelima cara di atas secara rutin, kemampuan membaca anak akan berkembang secara alami.",
      },
    ],
    relatedArticles: [2, 3, 5],
  },
  2: {
    id: 2,
    category: "Metode Pengajaran",
    title: "Pembelajaran Berbasis Gamifikasi untuk Anak Kelas 3 SD",
    excerpt:
      "Gamifikasi membuat belajar lebih menyenangkan. Pelajari bagaimana menerapkan teknik ini dalam pembelajaran Bahasa Indonesia.",
    author: "Budi Santoso, M.Pd",
    role: "Guru",
    date: "3 Des 2025",
    readTime: "7 menit",
    views: 987,
    likes: 72,
    avatarInitial: "B",
    coverImage: "🎮",
    content: [
      {
        type: "paragraph",
        text: "Gamifikasi adalah pendekatan pembelajaran yang mengintegrasikan elemen-elemen permainan ke dalam proses belajar. Metode ini terbukti sangat efektif untuk meningkatkan motivasi dan engagement siswa, terutama di tingkat SD.",
      },
      {
        type: "heading",
        text: "Apa itu Gamifikasi?",
      },
      {
        type: "paragraph",
        text: "Gamifikasi bukan berarti mengubah pembelajaran menjadi permainan, tetapi mengadopsi elemen-elemen yang membuat permainan menarik: poin, level, badge, dan kompetisi sehat.",
      },
      {
        type: "heading",
        text: "Manfaat Gamifikasi",
      },
      {
        type: "list",
        items: [
          "Meningkatkan motivasi belajar siswa",
          "Membuat pembelajaran lebih interaktif",
          "Memberikan feedback instan",
          "Mendorong kompetisi sehat",
          "Melatih problem solving",
        ],
      },
      {
        type: "paragraph",
        text: "Dengan menerapkan gamifikasi, guru dapat menciptakan lingkungan belajar yang lebih dinamis dan menyenangkan tanpa mengurangi substansi materi pembelajaran.",
      },
    ],
    relatedArticles: [1, 4, 6],
  },
};

function ArticleDetailPage() {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const article = articlesDetailData[articleId];

  if (!article) {
    return (
      <div className="article-detail-page">
        <MainNavbar />
        <div className="error-container">
          <h2>❌ Artikel tidak ditemukan</h2>
          <button onClick={() => navigate("/artikel")} className="btn-back">
            Kembali ke Daftar Artikel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="article-detail-page">
      <MainNavbar />

      {/* Hero Section */}
      <div className="article-detail-hero">
        <div className="container">
          <button
            onClick={() => navigate("/artikel")}
            className="btn-back-article"
          >
            ← Kembali ke Artikel
          </button>
          <span className="article-detail-category">{article.category}</span>
          <h1 className="article-detail-title">{article.title}</h1>
          <div className="article-detail-meta">
            <div className="meta-author">
              <div className="author-avatar-large">{article.avatarInitial}</div>
              <div className="author-info-large">
                <span className="author-name-large">{article.author}</span>
                <span className="author-role-large">{article.role}</span>
              </div>
            </div>
            <div className="meta-stats-large">
              <span>📅 {article.date}</span>
              <span>•</span>
              <span>⏱️ {article.readTime}</span>
              <span>•</span>
              <span>👁️ {article.views} views</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="article-cover">
        <div className="container">
          <div className="cover-placeholder">
            <span className="cover-icon">{article.coverImage}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="article-detail-content">
        <div className="container">
          <div className="content-layout">
            {/* Main Content */}
            <article className="article-main">
              {article.content.map((block, index) => {
                if (block.type === "paragraph") {
                  return (
                    <p key={index} className="content-paragraph">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === "heading") {
                  return (
                    <h2 key={index} className="content-heading">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "quote") {
                  return (
                    <blockquote key={index} className="content-quote">
                      <p>{block.text}</p>
                      {block.author && <cite>— {block.author}</cite>}
                    </blockquote>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={index} className="content-list">
                      {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "summary") {
                  return (
                    <div key={index} className="content-summary">
                      <h3>💡 Kesimpulan</h3>
                      <p>{block.text}</p>
                    </div>
                  );
                }
                return null;
              })}

              {/* Engagement Section */}
              <div className="article-engagement">
                <button className="btn-like">❤️ {article.likes} Suka</button>
                <button className="btn-share">📤 Bagikan</button>
                <button className="btn-bookmark">🔖 Simpan</button>
              </div>

              {/* Author Bio */}
              <div className="author-bio">
                <div className="author-bio-avatar">{article.avatarInitial}</div>
                <div className="author-bio-content">
                  <h3>Tentang Penulis</h3>
                  <p className="author-bio-name">{article.author}</p>
                  <p className="author-bio-desc">
                    {article.role} dengan pengalaman lebih dari 10 tahun dalam
                    bidang pendidikan Bahasa Indonesia untuk tingkat SD.
                  </p>
                </div>
              </div>

              {/* Comment Section */}
              <CommentSection articleId={articleId} />
            </article>

            {/* Sidebar */}
            <aside className="article-sidebar">
              <div className="sidebar-card">
                <h3>📑 Daftar Isi</h3>
                <ul className="toc-list">
                  {article.content
                    .filter((block) => block.type === "heading")
                    .map((heading, index) => (
                      <li key={index}>
                        <a href={`#heading-${index}`}>{heading.text}</a>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>📚 Artikel Terkait</h3>
                <div className="related-articles">
                  {article.relatedArticles.slice(0, 3).map((relId) => (
                    <div
                      key={relId}
                      className="related-item"
                      onClick={() => {
                        navigate(`/artikel/${relId}`);
                        window.scrollTo(0, 0);
                      }}
                    >
                      <h4>
                        {articlesDetailData[relId]?.title || "Artikel Lainnya"}
                      </h4>
                      <p>
                        {articlesDetailData[relId]?.readTime || "5 menit"} baca
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default ArticleDetailPage;
