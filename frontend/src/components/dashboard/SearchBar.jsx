// src/components/dashboard/SearchBar.jsx
import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch, initialValue = '' }) => {
  const [query, setQuery] = useState(initialValue);

  // Simple debounce for search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 400);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for resources (e.g. React, Node.js, CSS...)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="form-input search-input"
      />
      {query && (
        <button className="clear-search" onClick={() => setQuery('')}>
          &times;
        </button>
      )}
    </div>
  );
};

export default SearchBar;
