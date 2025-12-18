import React, { useState } from "react";
import "./FilterSort.css";

function FilterSort({ 
  filters = [], 
  sortOptions = [], 
  onFilterChange, 
  onSortChange,
  activeFilters = [],
  activeSort = ""
}) {
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const handleFilterToggle = (filterId) => {
    let newFilters;
    if (activeFilters.includes(filterId)) {
      newFilters = activeFilters.filter(f => f !== filterId);
    } else {
      newFilters = [...activeFilters, filterId];
    }
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
    setShowFilterDropdown(false);
  };

  const handleSortChange = (sortId) => {
    if (onSortChange) {
      onSortChange(sortId);
    }
    setShowSortDropdown(false);
  };

  const clearAllFilters = () => {
    if (onFilterChange) {
      onFilterChange([]);
    }
    setShowFilterDropdown(false);
  };

  const getActiveFilterCount = () => {
    return activeFilters.length;
  };

  const getActiveSortLabel = () => {
    const activeOption = sortOptions.find(opt => opt.id === activeSort);
    return activeOption ? activeOption.label : "Urutkan";
  };

  return (
    <div className="filter-sort-container">
      {/* Filter Button */}
      {filters.length > 0 && (
        <div className="filter-wrapper">
          <button
            className={`filter-btn ${getActiveFilterCount() > 0 ? "active" : ""}`}
            onClick={() => {
              setShowFilterDropdown(!showFilterDropdown);
              setShowSortDropdown(false);
            }}
          >
            <span className="btn-icon">🎯</span>
            <span>Filter</span>
            {getActiveFilterCount() > 0 && (
              <span className="filter-badge">{getActiveFilterCount()}</span>
            )}
          </button>

          {showFilterDropdown && (
            <>
              <div 
                className="dropdown-overlay" 
                onClick={() => setShowFilterDropdown(false)}
              />
              <div className="filter-dropdown">
                <div className="dropdown-header">
                  <h4>Filter</h4>
                  {getActiveFilterCount() > 0 && (
                    <button className="clear-btn" onClick={clearAllFilters}>
                      Hapus Semua
                    </button>
                  )}
                </div>
                <div className="filter-options">
                  {filters.map(filter => (
                    <label key={filter.id} className="filter-option">
                      <input
                        type="checkbox"
                        checked={activeFilters.includes(filter.id)}
                        onChange={() => handleFilterToggle(filter.id)}
                      />
                      <span className="filter-checkbox">
                        {activeFilters.includes(filter.id) && "✓"}
                      </span>
                      <span className="filter-label">{filter.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Sort Button */}
      {sortOptions.length > 0 && (
        <div className="sort-wrapper">
          <button
            className={`sort-btn ${activeSort ? "active" : ""}`}
            onClick={() => {
              setShowSortDropdown(!showSortDropdown);
              setShowFilterDropdown(false);
            }}
          >
            <span className="btn-icon">↕️</span>
            <span>{getActiveSortLabel()}</span>
          </button>

          {showSortDropdown && (
            <>
              <div 
                className="dropdown-overlay" 
                onClick={() => setShowSortDropdown(false)}
              />
              <div className="sort-dropdown">
                <div className="dropdown-header">
                  <h4>Urutkan Berdasarkan</h4>
                </div>
                <div className="sort-options">
                  {sortOptions.map(option => (
                    <button
                      key={option.id}
                      className={`sort-option ${activeSort === option.id ? "active" : ""}`}
                      onClick={() => handleSortChange(option.id)}
                    >
                      {option.label}
                      {activeSort === option.id && <span className="check-icon">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterSort;
