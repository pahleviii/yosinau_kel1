import React from "react";
import "./Pagination.css";

function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  itemsPerPage = 10,
  totalItems = 0,
  showItemsInfo = true 
}) {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
      // Announce page change to screen readers
      const announcement = `Halaman ${page} dari ${totalPages}`;
      announceToScreenReader(announcement);
    }
  };

  const announceToScreenReader = (message) => {
    const announcement = document.createElement("div");
    announcement.setAttribute("role", "status");
    announcement.setAttribute("aria-live", "polite");
    announcement.setAttribute("aria-atomic", "true");
    announcement.className = "sr-only";
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => document.body.removeChild(announcement), 1000);
  };

  const getItemsInfo = () => {
    const start = (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, totalItems);
    return `Menampilkan ${start}-${end} dari ${totalItems} item`;
  };

  if (totalPages <= 1) return null;

  return (
    <nav 
      className="pagination-container" 
      role="navigation" 
      aria-label="Pagination"
    >
      {showItemsInfo && totalItems > 0 && (
        <div className="pagination-info" aria-live="polite">
          {getItemsInfo()}
        </div>
      )}

      <div className="pagination">
        {/* Previous Button */}
        <button
          className="pagination-btn pagination-prev"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Halaman sebelumnya"
          aria-disabled={currentPage === 1}
        >
          ← Prev
        </button>

        {/* Page Numbers */}
        <div className="pagination-pages" role="list">
          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              className={`pagination-page ${
                page === currentPage ? "active" : ""
              } ${page === "..." ? "dots" : ""}`}
              onClick={() => page !== "..." && handlePageChange(page)}
              disabled={page === "..."}
              aria-label={page === "..." ? "Lainnya" : `Halaman ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
              role="listitem"
            >
              {page}
            </button>
          ))}
        </div>

        {/* Next Button */}
        <button
          className="pagination-btn pagination-next"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Halaman selanjutnya"
          aria-disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
