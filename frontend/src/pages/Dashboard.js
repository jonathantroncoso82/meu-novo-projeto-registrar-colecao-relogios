import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import WatchList from '../components/WatchList';
import WatchForm from '../components/WatchForm';
import WatchDetail from '../components/WatchDetail';
import FinancialDashboard from '../components/FinancialDashboard';
import ExportPanel from '../components/ExportPanel';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [activeTab, setActiveTab] = useState('collection');
  const [selectedWatch, setSelectedWatch] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  if (!token) {
    navigate('/login');
    return null;
  }

  const handleWatchAdded = () => {
    setShowForm(false);
    setRefreshKey(prev => prev + 1);
  };

  const handleWatchUpdated = () => {
    setSelectedWatch(null);
    setRefreshKey(prev => prev + 1);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <Navigation onLogout={handleLogout} />

      <div className="dashboard-container">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'collection' ? 'active' : ''}`}
            onClick={() => setActiveTab('collection')}
          >
            My Collection
          </button>
          <button
            className={`tab-btn ${activeTab === 'financial' ? 'active' : ''}`}
            onClick={() => setActiveTab('financial')}
          >
            Financial
          </button>
          <button
            className={`tab-btn ${activeTab === 'export' ? 'active' : ''}`}
            onClick={() => setActiveTab('export')}
          >
            Export
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'collection' && (
            <div className="collection-tab">
              <div className="collection-header">
                <h2>Watch Collection</h2>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowForm(!showForm)}
                >
                  {showForm ? 'Cancel' : 'Add Watch'}
                </button>
              </div>

              {showForm && (
                <WatchForm
                  token={token}
                  onWatchAdded={handleWatchAdded}
                />
              )}

              {selectedWatch ? (
                <WatchDetail
                  watch={selectedWatch}
                  token={token}
                  onBack={() => setSelectedWatch(null)}
                  onWatchUpdated={handleWatchUpdated}
                />
              ) : (
                <WatchList
                  key={refreshKey}
                  token={token}
                  onSelectWatch={setSelectedWatch}
                />
              )}
            </div>
          )}

          {activeTab === 'financial' && (
            <div className="financial-tab">
              <FinancialDashboard token={token} />
            </div>
          )}

          {activeTab === 'export' && (
            <div className="export-tab">
              <ExportPanel token={token} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
