import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForumPage.css";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";

function ForumPage() {
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState("all"); // all, my-posts, following
  const [searchQuery, setSearchQuery] = useState("");
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  // Sample forum data
  const forumPosts = [
    {
      id: 1,
      author: "Budi Santoso",
      avatar: "👨‍🎓",
      role: "Siswa",
      title: "Bagaimana cara membedakan kata benda dan kata kerja?",
      content: "Saya masih bingung membedakan kata benda dan kata kerja dalam kalimat. Ada tips?",
      category: "Materi",
      time: "2 jam yang lalu",
      replies: 5,
      likes: 12,
      isLiked: false,
      tags: ["Grammar", "Kata Benda", "Kata Kerja"],
    },
    {
      id: 2,
      author: "Siti Nurhaliza",
      avatar: "👩‍🎓",
      role: "Siswa",
      title: "Rekomendasi buku cerita anak berbahasa Indonesia",
      content: "Halo teman-teman! Ada yang punya rekomendasi buku cerita anak yang bagus untuk latihan membaca?",
      category: "Diskusi",
      time: "5 jam yang lalu",
      replies: 8,
      likes: 20,
      isLiked: true,
      tags: ["Membaca", "Buku"],
    },
    {
      id: 3,
      author: "Pak Ahmad",
      avatar: "👨‍🏫",
      role: "Guru",
      title: "Tips menulis paragraf yang baik dan benar",
      content: "Berikut beberapa tips untuk menulis paragraf yang efektif: 1) Tentukan ide pokok...",
      category: "Tips Guru",
      time: "1 hari yang lalu",
      replies: 15,
      likes: 45,
      isLiked: false,
      tags: ["Menulis", "Tips"],
      isPinned: true,
    },
    {
      id: 4,
      author: "Andi Wijaya",
      avatar: "👨‍🎓",
      role: "Siswa",
      title: "Cara menggunakan tanda baca dengan tepat?",
      content: "Saya sering salah dalam menggunakan tanda koma dan titik. Bagaimana aturan yang benar?",
      category: "Pertanyaan",
      time: "2 hari yang lalu",
      replies: 3,
      likes: 7,
      isLiked: false,
      tags: ["Tanda Baca", "EYD"],
    },
  ];

  const handleCreatePost = () => {
    if (!newPostTitle || !newPostContent) {
      alert("❌ Judul dan konten harus diisi!");
      return;
    }

    // TODO: Submit to backend
    alert("✅ Postingan berhasil dibuat!");
    setShowNewPostModal(false);
    setNewPostTitle("");
    setNewPostContent("");
  };

  return (
    <>
      <MainNavbar />
      
      <div className="forum-page">
        <div className="forum-container">
          {/* Header */}
          <div className="forum-header">
            <div className="forum-title-section">
              <h1>💬 Forum Diskusi</h1>
              <p>Bertanya, berbagi, dan belajar bersama!</p>
            </div>
            <button
              className="btn-new-post"
              onClick={() => setShowNewPostModal(true)}
            >
              ✏️ Buat Postingan Baru
            </button>
          </div>

          {/* Search & Filter */}
          <div className="forum-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Cari topik, pertanyaan, atau kata kunci..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="forum-tabs">
              <button
                className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                📋 Semua
              </button>
              <button
                className={`tab-btn ${activeTab === "my-posts" ? "active" : ""}`}
                onClick={() => setActiveTab("my-posts")}
              >
                📝 Postingan Saya
              </button>
              <button
                className={`tab-btn ${activeTab === "following" ? "active" : ""}`}
                onClick={() => setActiveTab("following")}
              >
                ⭐ Mengikuti
              </button>
            </div>
          </div>

          {/* Forum Posts */}
          <div className="forum-posts">
            {forumPosts.map((post) => (
              <div
                key={post.id}
                className={`forum-post-card ${post.isPinned ? "pinned" : ""}`}
              >
                {post.isPinned && (
                  <div className="pinned-badge">📌 Disematkan oleh Guru</div>
                )}

                <div className="post-header">
                  <div className="post-author-info">
                    <div className="author-avatar">{post.avatar}</div>
                    <div className="author-details">
                      <div className="author-name">
                        {post.author}
                        <span className="author-role">{post.role}</span>
                      </div>
                      <div className="post-time">{post.time}</div>
                    </div>
                  </div>
                  <div className="post-category">{post.category}</div>
                </div>

                <div className="post-content">
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-text">{post.content}</p>
                  
                  <div className="post-tags">
                    {post.tags.map((tag, index) => (
                      <span key={index} className="post-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="post-footer">
                  <button className={`action-btn ${post.isLiked ? "liked" : ""}`}>
                    {post.isLiked ? "❤️" : "🤍"} {post.likes}
                  </button>
                  <button className="action-btn">
                    💬 {post.replies} Balasan
                  </button>
                  <button className="action-btn">🔗 Bagikan</button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar (Optional - bisa ditaruh di samping) */}
          <div className="forum-sidebar">
            <div className="sidebar-card">
              <h3>📊 Kategori Populer</h3>
              <div className="category-list">
                <div className="category-item">
                  <span>📚 Materi</span>
                  <span className="category-count">45</span>
                </div>
                <div className="category-item">
                  <span>❓ Pertanyaan</span>
                  <span className="category-count">32</span>
                </div>
                <div className="category-item">
                  <span>💡 Tips & Trik</span>
                  <span className="category-count">28</span>
                </div>
                <div className="category-item">
                  <span>💬 Diskusi Umum</span>
                  <span className="category-count">56</span>
                </div>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>🌟 Kontributor Aktif</h3>
              <div className="contributor-list">
                <div className="contributor-item">
                  <span className="contributor-avatar">👨‍🏫</span>
                  <span className="contributor-name">Pak Ahmad</span>
                  <span className="contributor-badge">🏆</span>
                </div>
                <div className="contributor-item">
                  <span className="contributor-avatar">👩‍🎓</span>
                  <span className="contributor-name">Siti Nurhaliza</span>
                  <span className="contributor-badge">⭐</span>
                </div>
                <div className="contributor-item">
                  <span className="contributor-avatar">👨‍🎓</span>
                  <span className="contributor-name">Budi Santoso</span>
                  <span className="contributor-badge">✨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Create Post */}
      {showNewPostModal && (
        <div className="modal-overlay" onClick={() => setShowNewPostModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>✏️ Buat Postingan Baru</h2>
              <button
                className="modal-close"
                onClick={() => setShowNewPostModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group-forum">
                <label>Judul</label>
                <input
                  type="text"
                  placeholder="Tulis judul postingan..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                />
              </div>

              <div className="form-group-forum">
                <label>Konten</label>
                <textarea
                  rows="6"
                  placeholder="Tulis pertanyaan atau diskusi Anda..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                ></textarea>
              </div>

              <div className="form-group-forum">
                <label>Kategori</label>
                <select>
                  <option>Materi</option>
                  <option>Pertanyaan</option>
                  <option>Diskusi</option>
                  <option>Tips & Trik</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn-cancel"
                onClick={() => setShowNewPostModal(false)}
              >
                Batal
              </button>
              <button className="btn-submit" onClick={handleCreatePost}>
                📤 Posting
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default ForumPage;
