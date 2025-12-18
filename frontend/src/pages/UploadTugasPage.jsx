import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainNavbar from "../components/MainNavbar";
import Footer from "../components/Footer";
import "./UploadTugasPage.css";

function UploadTugasPage() {
  const navigate = useNavigate();

  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [formData, setFormData] = useState({
    assignment: "",
    subject: "",
    description: "",
  });

  // Mock assignments data
  const assignments = [
    { id: 1, name: "Tugas Matematika - Persamaan Linear", deadline: "2025-12-15" },
    { id: 2, name: "Tugas Fisika - Hukum Newton", deadline: "2025-12-18" },
    { id: 3, name: "Tugas Kimia - Reaksi Redoks", deadline: "2025-12-20" },
  ];

  const subjects = ["Matematika", "Fisika", "Kimia", "Biologi", "Bahasa Indonesia"];

  // Previous submissions
  const previousSubmissions = [
    {
      id: 1,
      assignment: "Tugas Matematika - Aljabar",
      file: "Tugas_Matematika_Dafa.pdf",
      uploadDate: "2025-12-08",
      status: "Dinilai",
      score: 95,
    },
    {
      id: 2,
      assignment: "Tugas Fisika - Gerak Lurus",
      file: "Tugas_Fisika_Dafa.docx",
      uploadDate: "2025-12-05",
      status: "Sedang Dinilai",
      score: null,
    },
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (files) => {
    const validFiles = files.filter((file) => {
      const validTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "image/jpeg",
        "image/png",
      ];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!validTypes.includes(file.type)) {
        alert(`❌ File ${file.name} tidak didukung. Gunakan PDF, DOC, DOCX, JPG, atau PNG.`);
        return false;
      }

      if (file.size > maxSize) {
        alert(`❌ File ${file.name} terlalu besar. Maksimal 10MB.`);
        return false;
      }

      return true;
    });

    setSelectedFiles((prev) => [...prev, ...validFiles]);
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.assignment) {
      alert("❌ Pilih tugas yang akan dikumpulkan!");
      return;
    }

    if (selectedFiles.length === 0) {
      alert("❌ Upload minimal 1 file!");
      return;
    }

    // Simulate upload progress
    selectedFiles.forEach((file, index) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress((prev) => ({ ...prev, [index]: progress }));

        if (progress >= 100) {
          clearInterval(interval);
          if (index === selectedFiles.length - 1) {
            setTimeout(() => {
              alert("✅ Tugas berhasil dikumpulkan!");
              setSelectedFiles([]);
              setUploadProgress({});
              setFormData({ assignment: "", subject: "", description: "" });
            }, 500);
          }
        }
      }, 200);
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const getFileIcon = (type) => {
    if (type.includes("pdf")) return "📄";
    if (type.includes("word")) return "📝";
    if (type.includes("image")) return "🖼️";
    return "📎";
  };

  return (
    <>
      <MainNavbar />

      <div className="upload-tugas-page">
        <div className="upload-header">
          <h1>📤 Upload Tugas</h1>
          <p>Kumpulkan tugas Anda dengan mudah dan cepat</p>
        </div>

        <div className="upload-container">
          {/* Left: Upload Form */}
          <div className="upload-section">
            <form onSubmit={handleSubmit}>
              {/* Assignment Selection */}
              <div className="form-group">
                <label>📚 Pilih Tugas *</label>
                <select
                  name="assignment"
                  value={formData.assignment}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">-- Pilih Tugas --</option>
                  {assignments.map((asn) => (
                    <option key={asn.id} value={asn.id}>
                      {asn.name} (Deadline: {new Date(asn.deadline).toLocaleDateString("id-ID")})
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <div className="form-group">
                <label>📖 Mata Pelajaran *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">-- Pilih Mata Pelajaran --</option>
                  {subjects.map((subj, idx) => (
                    <option key={idx} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div className="form-group">
                <label>✍️ Catatan (Optional)</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tambahkan catatan untuk guru (opsional)"
                />
              </div>

              {/* File Upload Area */}
              <div className="form-group">
                <label>📎 Upload File *</label>
                <div
                  className={`file-upload-area ${dragActive ? "drag-active" : ""}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="upload-icon">📁</div>
                  <h3>Drag & Drop file di sini</h3>
                  <p>atau</p>
                  <label className="btn-browse">
                    📂 Browse File
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      style={{ display: "none" }}
                    />
                  </label>
                  <p className="upload-hint">
                    Format: PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)
                  </p>
                </div>
              </div>

              {/* Selected Files */}
              {selectedFiles.length > 0 && (
                <div className="selected-files">
                  <h4>📋 File yang Dipilih ({selectedFiles.length})</h4>
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="file-item">
                      <div className="file-icon">{getFileIcon(file.type)}</div>
                      <div className="file-info">
                        <div className="file-name">{file.name}</div>
                        <div className="file-size">{formatFileSize(file.size)}</div>
                        {uploadProgress[index] !== undefined && (
                          <div className="upload-progress-bar">
                            <div
                              className="upload-progress-fill"
                              style={{ width: `${uploadProgress[index]}%` }}
                            />
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        className="btn-remove-file"
                        onClick={() => removeFile(index)}
                        disabled={uploadProgress[index] !== undefined}
                      >
                        ❌
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-submit-tugas"
                disabled={Object.keys(uploadProgress).length > 0}
              >
                {Object.keys(uploadProgress).length > 0
                  ? "⏳ Uploading..."
                  : "✅ Kumpulkan Tugas"}
              </button>
            </form>
          </div>

          {/* Right: Assignment Info & History */}
          <div className="upload-sidebar">
            {/* Assignment Info */}
            <div className="info-card">
              <h3>📋 Tugas Aktif</h3>
              <div className="assignment-list">
                {assignments.map((asn) => {
                  const deadline = new Date(asn.deadline);
                  const today = new Date();
                  const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
                  const isUrgent = daysLeft <= 3;

                  return (
                    <div key={asn.id} className={`assignment-item ${isUrgent ? "urgent" : ""}`}>
                      <div className="assignment-name">{asn.name}</div>
                      <div className="assignment-deadline">
                        ⏰ {deadline.toLocaleDateString("id-ID")}
                        <span className={`days-left ${isUrgent ? "urgent" : ""}`}>
                          ({daysLeft} hari lagi)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Upload History */}
            <div className="info-card">
              <h3>📜 Riwayat Upload</h3>
              <div className="submission-history">
                {previousSubmissions.map((sub) => (
                  <div key={sub.id} className="submission-item">
                    <div className="submission-header">
                      <div className="submission-name">{sub.assignment}</div>
                      <div className={`submission-status status-${sub.status.replace(/\s+/g, "-").toLowerCase()}`}>
                        {sub.status}
                      </div>
                    </div>
                    <div className="submission-details">
                      <div>📎 {sub.file}</div>
                      <div>📅 {new Date(sub.uploadDate).toLocaleDateString("id-ID")}</div>
                      {sub.score && (
                        <div className="submission-score">
                          ⭐ Nilai: <strong>{sub.score}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-view-all" onClick={() => navigate("/dashboard-siswa")}>
                Lihat Semua →
              </button>
            </div>

            {/* Tips */}
            <div className="info-card tips-card">
              <h3>💡 Tips Upload Tugas</h3>
              <ul>
                <li>Pastikan file dalam format yang benar</li>
                <li>Beri nama file yang jelas dan mudah dikenali</li>
                <li>Upload sebelum deadline berakhir</li>
                <li>Periksa kembali sebelum submit</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UploadTugasPage;
