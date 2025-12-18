import React, { useState, useEffect, useRef } from "react";
import { useKeyboardNavigation } from "../hooks/useKeyboardNavigation";
import "./SearchBar.css";

function SearchBar({ 
  placeholder = "Cari...", 
  onSearch, 
  debounceDelay = 500,
  showClearButton = true 
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onSearch) {
        onSearch(searchTerm);
      }
    }, debounceDelay);

    return () => clearTimeout(timer);
  }, [searchTerm, debounceDelay, onSearch]);

  const handleClear = () => {
    setSearchTerm("");
    if (onSearch) {
      onSearch("");
    }
    inputRef.current?.focus();
  };

  // Keyboard navigation
  useKeyboardNavigation({
    onEscape: () => {
      if (searchTerm) {
        handleClear();
      } else {
        inputRef.current?.blur();
      }
    },
  });

  return (
    <div 
      className={`search-bar ${isFocused ? "focused" : ""}`}
      role="search"
    >
      <span 
        className="search-icon" 
        aria-hidden="true"
      >
        🔍
      </span>
      <input
        ref={inputRef}
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-label={placeholder}
        aria-describedby="search-hint"
      />
      <span id="search-hint" className="sr-only">
        Tekan Escape untuk menghapus pencarian
      </span>
      {showClearButton && searchTerm && (
        <button 
          className="search-clear" 
          onClick={handleClear}
          aria-label="Hapus pencarian"
          tabIndex={0}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
