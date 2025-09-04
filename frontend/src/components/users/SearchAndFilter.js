import React, { useState } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';

const SearchAndFilter = ({ 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  sortOrder, 
  onSortChange,
  onFilterReset 
}) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleSearchChange = (e) => {
    onSearchChange(e.target.value);
  };

  const handleSortChange = (field) => {
    const newOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    onSortChange(field, newOrder);
  };

  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
    { value: 'company', label: 'Company' },
    { value: 'createdAt', label: 'Created Date' }
  ];

  return (
    <div className="search-filter-container">
      <div className="search-container">
        <div className="search-input-group">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search users by name, email, company, or city..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="form-input search-input"
          />
        </div>
        
        <button
          className="btn btn-outline"
          onClick={() => setShowFilters(!showFilters)}
        >
          <FiFilter />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label className="form-label">Sort by:</label>
            <div className="sort-options">
              {sortOptions.map(option => (
                <button
                  key={option.value}
                  className={`sort-btn ${sortBy === option.value ? 'active' : ''}`}
                  onClick={() => handleSortChange(option.value)}
                >
                  {option.label}
                  {sortBy === option.value && (
                    <span className="sort-order">
                      {sortOrder === 'asc' ? ' ↑' : ' ↓'}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          
          <div className="filter-actions">
            <button
              className="btn btn-sm btn-secondary"
              onClick={onFilterReset}
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;
