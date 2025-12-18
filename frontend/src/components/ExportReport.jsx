import React, { useState } from "react";
import "./ExportReport.css";

function ExportReport() {
  const [selectedReport, setSelectedReport] = useState("progress");
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [isExporting, setIsExporting] = useState(false);

  // Mock data laporan
  const reportData = {
    student: {
      name: "Dafa Ramadhan",
      class: "3A",
      nisn: "0051234567",
    },
    progress: {
      totalMateri: 12,
      totalKuis: 8,
      averageScore: 85,
      totalPoin: 2850,
      streak: 7,
      badges: 12,
    },
    subjects: [
      { name: "Bahasa Indonesia", progress: 75, score: 88 },
      { name: "Matematika", progress: 60, score: 82 },
      { name: "IPA", progress: 45, score: 79 },
    ],
    activities: [
      { date: "2025-12-10", title: "Kuis Kata Benda", score: 90 },
      { date: "2025-12-08", title: "Tugas Menulis", score: 88 },
      { date: "2025-12-05", title: "Kuis Kata Kerja", score: 92 },
    ],
  };

  const handleExportPDF = () => {
    setIsExporting(true);

    // Simulate export process
    setTimeout(() => {
      // Create PDF content
      const pdfContent = generatePDFContent();
      
      // Create blob and download
      const blob = new Blob([pdfContent], { type: "text/html" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Laporan_${reportData.student.name}_${new Date().toISOString().split("T")[0]}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setIsExporting(false);
      alert("✅ Laporan berhasil diexport!");
    }, 1500);
  };

  const generatePDFContent = () => {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Laporan Siswa - ${reportData.student.name}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      padding: 40px;
      background: #f9fafb;
    }
    .report-container {
      max-width: 800px;
      margin: 0 auto;
      background: #fff;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .report-header {
      text-align: center;
      margin-bottom: 40px;
      border-bottom: 3px solid #2563eb;
      padding-bottom: 20px;
    }
    .report-logo {
      width: 60px;
      height: 60px;
      background: #2563eb;
      color: #fff;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .report-title {
      font-size: 28px;
      color: #1f2937;
      margin-bottom: 8px;
    }
    .report-subtitle {
      color: #6b7280;
      font-size: 14px;
    }
    .student-info {
      background: #f3f4f6;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
    }
    .student-info table {
      width: 100%;
    }
    .student-info td {
      padding: 8px;
      font-size: 14px;
    }
    .student-info td:first-child {
      color: #6b7280;
      width: 150px;
    }
    .student-info td:last-child {
      font-weight: 600;
      color: #1f2937;
    }
    .section-title {
      font-size: 18px;
      color: #1f2937;
      margin: 30px 0 16px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e5e7eb;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 30px;
    }
    .stat-box {
      background: #f9fafb;
      padding: 16px;
      border-radius: 8px;
      text-align: center;
      border: 1px solid #e5e7eb;
    }
    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: #2563eb;
      margin-bottom: 4px;
    }
    .stat-label {
      font-size: 12px;
      color: #6b7280;
    }
    .progress-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
    }
    .progress-table th,
    .progress-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e5e7eb;
    }
    .progress-table th {
      background: #f3f4f6;
      font-weight: 600;
      color: #374151;
      font-size: 14px;
    }
    .progress-table td {
      font-size: 14px;
      color: #1f2937;
    }
    .progress-bar-container {
      width: 100%;
      height: 8px;
      background: #e5e7eb;
      border-radius: 4px;
      overflow: hidden;
    }
    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #3b82f6, #2563eb);
      border-radius: 4px;
    }
    .report-footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #e5e7eb;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
    }
    .signature-section {
      display: flex;
      justify-content: space-between;
      margin-top: 60px;
    }
    .signature-box {
      text-align: center;
      width: 200px;
    }
    .signature-line {
      border-top: 1px solid #000;
      margin-top: 60px;
      padding-top: 8px;
      font-size: 14px;
      color: #1f2937;
    }
    @media print {
      body { padding: 0; background: #fff; }
      .report-container { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="report-container">
    <!-- Header -->
    <div class="report-header">
      <div class="report-logo">Y</div>
      <h1 class="report-title">LAPORAN PEMBELAJARAN SISWA</h1>
      <p class="report-subtitle">Platform Yosinau • Periode: ${getPeriodLabel()}</p>
    </div>

    <!-- Student Info -->
    <div class="student-info">
      <table>
        <tr>
          <td>Nama Siswa</td>
          <td>${reportData.student.name}</td>
        </tr>
        <tr>
          <td>Kelas</td>
          <td>${reportData.student.class}</td>
        </tr>
        <tr>
          <td>NISN</td>
          <td>${reportData.student.nisn}</td>
        </tr>
        <tr>
          <td>Tanggal Cetak</td>
          <td>${new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}</td>
        </tr>
      </table>
    </div>

    <!-- Statistics -->
    <h2 class="section-title">📊 Ringkasan Statistik</h2>
    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-value">${reportData.progress.totalMateri}</div>
        <div class="stat-label">Materi Dipelajari</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${reportData.progress.totalKuis}</div>
        <div class="stat-label">Kuis Dikerjakan</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${reportData.progress.averageScore}%</div>
        <div class="stat-label">Rata-rata Nilai</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${reportData.progress.totalPoin}</div>
        <div class="stat-label">Total Poin</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${reportData.progress.streak}</div>
        <div class="stat-label">Hari Berturut</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${reportData.progress.badges}</div>
        <div class="stat-label">Badge Diperoleh</div>
      </div>
    </div>

    <!-- Subject Progress -->
    <h2 class="section-title">📚 Progress Per Mata Pelajaran</h2>
    <table class="progress-table">
      <thead>
        <tr>
          <th>Mata Pelajaran</th>
          <th>Progress</th>
          <th>Rata-rata Nilai</th>
        </tr>
      </thead>
      <tbody>
        ${reportData.subjects
          .map(
            (subject) => `
          <tr>
            <td>${subject.name}</td>
            <td>
              <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${subject.progress}%"></div>
              </div>
              <span style="font-size: 12px; color: #6b7280;">${subject.progress}%</span>
            </td>
            <td><strong>${subject.score}</strong></td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>

    <!-- Recent Activities -->
    <h2 class="section-title">🎯 Aktivitas Terbaru</h2>
    <table class="progress-table">
      <thead>
        <tr>
          <th>Tanggal</th>
          <th>Aktivitas</th>
          <th>Nilai</th>
        </tr>
      </thead>
      <tbody>
        ${reportData.activities
          .map(
            (activity) => `
          <tr>
            <td>${new Date(activity.date).toLocaleDateString("id-ID")}</td>
            <td>${activity.title}</td>
            <td><strong>${activity.score}</strong></td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>

    <!-- Signature -->
    <div class="signature-section">
      <div class="signature-box">
        <div class="signature-line">
          Orang Tua/Wali
        </div>
      </div>
      <div class="signature-box">
        <div class="signature-line">
          Guru Pembimbing
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="report-footer">
      <p>© 2025 Yosinau - Platform Pembelajaran Bahasa Indonesia</p>
      <p>Dicetak pada: ${new Date().toLocaleString("id-ID")}</p>
    </div>
  </div>
</body>
</html>
    `;
  };

  const getPeriodLabel = () => {
    const periods = {
      week: "Minggu Ini",
      month: "Bulan Ini",
      semester: "Semester Ini",
      year: "Tahun Ini",
    };
    return periods[selectedPeriod] || "Periode Custom";
  };

  return (
    <div className="export-report">
      <div className="export-header">
        <h2>📄 Export Laporan</h2>
        <p>Unduh laporan pembelajaran dalam format PDF</p>
      </div>

      <div className="export-form">
        {/* Jenis Laporan */}
        <div className="form-group">
          <label>Jenis Laporan</label>
          <select
            value={selectedReport}
            onChange={(e) => setSelectedReport(e.target.value)}
            className="form-select"
          >
            <option value="progress">Laporan Progress Belajar</option>
            <option value="quiz">Laporan Hasil Kuis</option>
            <option value="activity">Laporan Aktivitas</option>
            <option value="complete">Laporan Lengkap</option>
          </select>
        </div>

        {/* Periode */}
        <div className="form-group">
          <label>Periode</label>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="form-select"
          >
            <option value="week">Minggu Ini</option>
            <option value="month">Bulan Ini</option>
            <option value="semester">Semester Ini</option>
            <option value="year">Tahun Ini</option>
          </select>
        </div>

        {/* Preview */}
        <div className="report-preview">
          <div className="preview-header">
            <span className="preview-icon">📊</span>
            <div className="preview-info">
              <h3>{selectedReport === "progress" ? "Laporan Progress Belajar" : "Laporan"}</h3>
              <p>Periode: {getPeriodLabel()}</p>
            </div>
          </div>
          <div className="preview-stats">
            <div className="preview-stat">
              <span className="stat-label">Total Halaman</span>
              <span className="stat-value">3 halaman</span>
            </div>
            <div className="preview-stat">
              <span className="stat-label">Format</span>
              <span className="stat-value">HTML/PDF</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="export-actions">
          <button
            className="btn-export-pdf"
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            {isExporting ? (
              <>
                <span className="spinner"></span> Mengexport...
              </>
            ) : (
              <>📥 Export PDF</>
            )}
          </button>
          <button className="btn-preview">👁️ Preview</button>
        </div>
      </div>
    </div>
  );
}

export default ExportReport;
