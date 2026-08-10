import React, { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import WatchForm from '../components/WatchForm';
import WatchList from '../components/WatchList';
import WatchDetail from '../components/WatchDetail';
import './Dashboard.css';

const Dashboard = () => {
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [editingWatch, setEditingWatch] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [filters, setFilters] = useState({ brand: '', model: '', year: '' });

  const token = localStorage.getItem('token');

  const fetchWatches = async (page = 1, filterParams = {}) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page,
        limit: 10,
        ...filterParams
      });

      const response = await fetch(`http://localhost:5000/api/watches?${params}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch watches');
      }

      const data = await response.json();
      setWatches(data.data);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatches(1, filters);
  }, []);

  const handleAddWatch = async (watchData) => {
    try {
      const response = await fetch('http://localhost:5000/api/watches', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(watchData)
      });

      if (!response.ok) {
        throw new Error('Failed to add watch');
      }

      setShowForm(false);
      fetchWatches(1, filters);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateWatch = async (watchData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/watches/${editingWatch.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(watchData)
      });

      if (!response.ok) {
        throw new Error('Failed to update watch');
      }

      setEditingWatch(null);
      setSelectedWatch(null);
      fetchWatches(pagination.page, filters);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteWatch = async (watchId) => {
    if (!window.confirm('Are you sure you want to delete this watch?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/watches/${watchId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete watch');
      }

      setSelectedWatch(null);
      fetchWatches(pagination.page, filters);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleViewWatch = (watch) => {
    setSelectedWatch(watch);
    setEditingWatch(null);
  };

  const handleEditWatch = (watch) => {
    setEditingWatch(watch);
    setSelectedWatch(null);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchWatches(1, newFilters);
  };

  const handlePageChange = (newPage) => {
    fetchWatches(newPage, filters);
  };

  return (
    <div className="dashboard">
      <Navigation />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>My Watch Collection</h1>
          <button 
            className="btn btn-primary" 
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'Add Watch'}
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {showForm && (
          <div className="form-section">
            <WatchForm onSubmit={handleAddWatch} />
          </div>
        )}

        <div className="dashboard-content">
          <div className="watches-section">
            <WatchList 
              watches={watches}
              loading={loading}
              pagination={pagination}
              filters={filters}
              onViewWatch={handleViewWatch}
              onEditWatch={handleEditWatch}
              onDeleteWatch={handleDeleteWatch}
              onFilterChange={handleFilterChange}
              onPageChange={handlePageChange}
            />
          </div>

          {(selectedWatch || editingWatch) && (
            <div className="detail-section">
              <WatchDetail 
                watch={editingWatch || selectedWatch}
                isEditing={!!editingWatch}
                onUpdate={handleUpdateWatch}
                onCancel={() => {
                  setSelectedWatch(null);
                  setEditingWatch(null);
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
