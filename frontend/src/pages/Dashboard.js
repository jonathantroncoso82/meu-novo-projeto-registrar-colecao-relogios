import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WatchList from '../components/WatchList';
import WatchForm from '../components/WatchForm';
import './Dashboard.css';

function Dashboard() {
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingWatch, setEditingWatch] = useState(null);
  const [stats, setStats] = useState({
    totalWatches: 0,
    totalValue: 0,
    averageValue: 0,
  });

  const token = localStorage.getItem('token');
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';

  useEffect(() => {
    fetchWatches();
  }, []);

  const fetchWatches = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${apiUrl}/api/watches`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWatches(response.data);
      calculateStats(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load watches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (watchList) => {
    const totalWatches = watchList.length;
    const totalValue = watchList.reduce((sum, watch) => sum + (parseFloat(watch.current_value) || 0), 0);
    const averageValue = totalWatches > 0 ? totalValue / totalWatches : 0;

    setStats({
      totalWatches,
      totalValue: totalValue.toFixed(2),
      averageValue: averageValue.toFixed(2),
    });
  };

  const handleAddWatch = async (watchData) => {
    try {
      const response = await axios.post(`${apiUrl}/api/watches`, watchData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWatches([response.data, ...watches]);
      calculateStats([response.data, ...watches]);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to add watch');
      console.error(err);
    }
  };

  const handleUpdateWatch = async (watchId, watchData) => {
    try {
      const response = await axios.put(`${apiUrl}/api/watches/${watchId}`, watchData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWatches(watches.map(w => w.id === watchId ? response.data : w));
      calculateStats(watches.map(w => w.id === watchId ? response.data : w));
      setEditingWatch(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to update watch');
      console.error(err);
    }
  };

  const handleDeleteWatch = async (watchId) => {
    if (window.confirm('Are you sure you want to delete this watch?')) {
      try {
        await axios.delete(`${apiUrl}/api/watches/${watchId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const updatedWatches = watches.filter(w => w.id !== watchId);
        setWatches(updatedWatches);
        calculateStats(updatedWatches);
        setError('');
      } catch (err) {
        setError('Failed to delete watch');
        console.error(err);
      }
    }
  };

  const handleEditWatch = (watch) => {
    setEditingWatch(watch);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingWatch(null);
  };

  if (loading) {
    return <div className="dashboard-loading">Loading your collection...</div>;
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>My Watch Collection</h1>
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            + Add Watch
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Watches</h3>
            <p className="stat-value">{stats.totalWatches}</p>
          </div>
          <div className="stat-card">
            <h3>Total Value</h3>
            <p className="stat-value">${stats.totalValue}</p>
          </div>
          <div className="stat-card">
            <h3>Average Value</h3>
            <p className="stat-value">${stats.averageValue}</p>
          </div>
        </div>

        {showForm && (
          <WatchForm
            watch={editingWatch}
            onSubmit={editingWatch ? (data) => handleUpdateWatch(editingWatch.id, data) : handleAddWatch}
            onCancel={handleCloseForm}
          />
        )}

        <WatchList
          watches={watches}
          onEdit={handleEditWatch}
          onDelete={handleDeleteWatch}
        />
      </div>
    </div>
  );
}

export default Dashboard;
