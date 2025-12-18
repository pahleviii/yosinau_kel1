import React, { useState } from "react";
import "./ManageContent.css";

function ManageContent() {
  const [activeTab, setActiveTab] = useState("materi");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // State form
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    unit: "",
    difficulty: "mudah",
    duration: "",
    content: "",
  });

  // Mock data materi
  const [materials, setMaterials] = useState([
    {
      id: 1,
      title: "Kata Benda dan Kata Kerja",
      unit: "Unit 1",
      difficulty: "mudah",
      duration: "30 menit",
      status: "published",
      students: 45,
      completion: 78,
      createdAt: "2025-12-01",
    },
    {
      id: 2,
      title: "Kalimat Sederhana",
      unit: "Unit 1",
      difficulty: "mudah",
      duration: "25 menit",
      status: "published",
      students: 42,
      completion: 65,
      createdAt: "2025-12-03",
    },
    {
      id: 3,
      title: "Menulis Paragraf",
      unit: "Unit 2",
      difficulty: "sedang",
      duration: "45 menit",
      status: "draft",
      students: 0,
      completion: 0,
      createdAt: "2025-12-08",
    },
  ]);

  // Mock data kuis
  const [quizzes, setQuizzes] = useState([
    {
      id: 1,
      title: "Kuis Kata Benda",
      unit: "Unit 1",
      questions: 10,
      duration: "15 menit",
      status: "published",
      attempts: 120,
      avgScore: 85,
      createdAt: "2025-12-02",
    },
    {
      id: 2,
      title: "Kuis Kata Kerja",
      unit: "Unit 1",
      questions: 10,
      duration: "15 menit",
      status: "published",
      attempts: 98,
      avgScore: 82,
      createdAt: "2025-12-04",
    },
    {
      id: 3,
      title: "Kuis Menulis Kalimat",
      unit: "Unit 2",
      questions: 8,
      duration: "20 menit",
      status: "draft",
      attempts: 0,
      avgScore: 0,
      createdAt: "2025-12-09",
    },
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setFormData({
      title: "",
      description: "",
      unit: "",
      difficulty: "mudah",
      duration: "",
      content: "",
    });
    setShowAddModal(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description || "",
      unit: item.unit,
      difficulty: item.difficulty || "mudah",
      duration: item.duration,
      content: item.content || "",
    });
    setShowAddModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (activeTab === "materi") {
      if (editingItem) {
        setMaterials(
          materials.map((m) =>
            m.id === editingItem.id ? { ...m, ...formData } : m
          )
        );
      } else {
        const newMaterial = {
          id: materials.length + 1,
          ...formData,
          status: "draft",
          students: 0,
          completion: 0,
          createdAt: new Date().toISOString().split("T")[0],
        };
        setMaterials([...materials, newMaterial]);
      }
    } else {
      if (editingItem) {
        setQuizzes(
          quizzes.map((q) =>
            q.id === editingItem.id ? { ...q, ...formData } : q
          )
        );
      } else {
        const newQuiz = {
          id: quizzes.length + 1,
          ...formData,
          questions: 10,
          status: "draft",
          attempts: 0,
          avgScore: 0,
          createdAt: new Date().toISOString().split("T")[0],
        };
        setQuizzes([...quizzes, newQuiz]);
      }
    }

    setShowAddModal(false);
    alert("✅ Berhasil disimpan!");
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus?")) {
      if (activeTab === "materi") {
        setMaterials(materials.filter((m) => m.id !== id));
      } else {
        setQuizzes(quizzes.filter((q) => q.id !== id));
      }
      alert("✅ Berhasil dihapus!");
    }
  };

  const handlePublish = (id) => {
    if (activeTab === "materi") {
      setMaterials(
        materials.map((m) =>
          m.id === id ? { ...m, status: m.status === "published" ? "draft" : "published" } : m
        )
      );
    } else {
      setQuizzes(
        quizzes.map((q) =>
          q.id === id ? { ...q, status: q.status === "published" ? "draft" : "published" } : q
        )
      );
    }
  };

  const currentData = activeTab === "materi" ? materials : quizzes;

  return (
    <div className="manage-content">
      <div className="manage-header">
        <div className="header-left">
          <h2>📚 Kelola Konten</h2>
          <p>Kelola materi pembelajaran dan kuis</p>
        </div>
        <button className="btn-add-new" onClick={handleAddNew}>
          ➕ Tambah {activeTab === "materi" ? "Materi" : "Kuis"}
        </button>
      </div>

      {/* Tabs */}
      <div className="content-tabs">
        <button
          className={`tab-btn ${activeTab === "materi" ? "active" : ""}`}
          onClick={() => setActiveTab("materi")}
        >
          📖 Materi ({materials.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "kuis" ? "active" : ""}`}
          onClick={() => setActiveTab("kuis")}
        >
          📝 Kuis ({quizzes.length})
        </button>
      </div>

      {/* Content List */}
      <div className="content-list">
        {currentData.map((item) => (
          <div key={item.id} className="content-card">
            <div className="card-header">
              <div className="card-title-section">
                <h3>{item.title}</h3>
                <span className={`status-badge ${item.status}`}>
                  {item.status === "published" ? "✓ Published" : "📝 Draft"}
                </span>
              </div>
              <div className="card-actions">
                <button
                  className="btn-action edit"
                  onClick={() => handleEdit(item)}
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  className="btn-action publish"
                  onClick={() => handlePublish(item.id)}
                  title={item.status === "published" ? "Unpublish" : "Publish"}
                >
                  {item.status === "published" ? "👁️" : "🚀"}
                </button>
                <button
                  className="btn-action delete"
                  onClick={() => handleDelete(item.id)}
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>

            <div className="card-meta">
              <span className="meta-item">
                📂 {item.unit}
              </span>
              <span className="meta-item">
                ⏱️ {item.duration}
              </span>
              {activeTab === "materi" && (
                <>
                  <span className="meta-item">
                    👥 {item.students} siswa
                  </span>
                  <span className="meta-item">
                    ✅ {item.completion}% selesai
                  </span>
                </>
              )}
              {activeTab === "kuis" && (
                <>
                  <span className="meta-item">
                    ❓ {item.questions} soal
                  </span>
                  <span className="meta-item">
                    📊 {item.avgScore}% rata-rata
                  </span>
                </>
              )}
            </div>

            <div className="card-footer">
              <span className="created-date">
                Dibuat: {new Date(item.createdAt).toLocaleDateString("id-ID")}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {editingItem ? "✏️ Edit" : "➕ Tambah"}{" "}
                {activeTab === "materi" ? "Materi" : "Kuis"}
              </h3>
              <button
                className="btn-close-modal"
                onClick={() => setShowAddModal(false)}
              >
                ✕
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSave}>
              <div className="form-group">
                <label>Judul *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Masukkan judul"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Unit *</label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Pilih Unit</option>
                    <option value="Unit 1">Unit 1</option>
                    <option value="Unit 2">Unit 2</option>
                    <option value="Unit 3">Unit 3</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Durasi *</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="30 menit"
                    required
                  />
                </div>
              </div>

              {activeTab === "materi" && (
                <div className="form-group">
                  <label>Tingkat Kesulitan</label>
                  <select
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleInputChange}
                  >
                    <option value="mudah">Mudah</option>
                    <option value="sedang">Sedang</option>
                    <option value="sulit">Sulit</option>
                  </select>
                </div>
              )}

              <div className="form-group">
                <label>Deskripsi</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Masukkan deskripsi singkat"
                />
              </div>

              <div className="form-group">
                <label>Konten</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Masukkan konten pembelajaran"
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowAddModal(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-save">
                  💾 Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageContent;
