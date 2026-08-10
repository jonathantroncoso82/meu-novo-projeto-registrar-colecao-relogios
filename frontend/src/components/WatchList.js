import React, { useState } from 'react';
import './WatchList.css';

const WatchList = ({ 
  watches, 
  loading, 
  pagination, 
  filters, 
  onViewWatch, 
  onEditWatch, 
  onDeleteWatch,
  onFilterChange,
  onPageChange 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...localFilters, [name]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleClearFilters = () => {
    setLocalFilters({ brand: '', model: '', year: '' });
    onFilterChange({ brand: '', model: '', year: '' });
  };

  return (
    <div className="watch-list-container">
      <div className="filters-section">
        <h3>Filters</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label>Brand</label>
            <input
              type="text"
              name="brand"
              value={localFilters.brand}
              onChange={handleFilterChange}
              placeholder="Search by brand..."
            />
          </div>
          <div className="filter-group">
            <label>Model</label>
            <input
              type="text"
              name="model"
              value={localFilters.model}
              onChange={handleFilterChange}
              placeholder="Search by model..."
            />
          </div>
          <div className="filter-group">
            <label>Year</label>
            <input
              type="number"
              name="year"
              value={localFilters.year}
              onChange={handleFilterChange}
              placeholder="Search by year..."
            />
          </div>
          <button className="btn-clear-filters" onClick={handleClearFilters}>
            Clear Filters
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading watches...</div>
      ) : watches.length === 0 ? (
        <div className="empty-state">
          <p>No watches found. Add your first watch to get started!</p>
        </div>
      ) : (
        <>
          <div className="watches-grid">
            {watches.map(watch => (
              <div key={watch.id} className="watch-card">
                <div className="card-header">
                  <h3>{watch.brand}</h3>
                  <div className="card-actions">
                    <button 
                      className="btn-icon" 
                      onClick={() => onViewWatch(watch)}
                      title="View details"
                    >
                      👁️
                    </button>
                    <button 
                      className="btn-icon" 
                      onClick={() => onEditWatch(watch)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      className="btn-icon btn-danger" 
                      onClick={() => onDeleteWatch(watch.id)}
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="card-body">
                  <p className="model">{watch.model}</p>
                  {watch.year && <p className="year">Year: {watch.year}</p>}
                  {watch.reference && <p className="reference">Ref: {watch.reference}</p>}
                  {watch.movement && <p className="movement">{watch.movement}</p>}
                  {watch.case_material && <p className="material">{watch.case_material}</p>}
                </div>
                <div className="card-footer">
                  <small>{new Date(watch.created_at).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="pagination">
            <button 
              className="btn-pagination" 
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
            >
              ← Previous
            </button>
            <span className="page-info">
              Page {pagination.page} of {pagination.pages} (Total: {pagination.total})
            </span>
            <button 
              className="btn-pagination" 
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.pages}
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default WatchList;
