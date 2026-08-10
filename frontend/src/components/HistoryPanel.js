import React, { useState, useEffect } from 'react';
import './HistoryPanel.css';

const HistoryPanel = ({ watchId, token }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:3001/api/watches/${watchId}/history`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch history');
        }

        const data = await response.json();
        setHistory(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };

    if (watchId && token) {
      fetchHistory();
    }
  }, [watchId, token]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="history-panel"><p>Loading history...</p></div>;
  }

  if (error) {
    return <div className="history-panel error"><p>Error: {error}</p></div>;
  }

  return (
    <div className="history-panel">
      <h3>Change History</h3>
      {history.length === 0 ? (
        <p className="no-history">No changes recorded yet</p>
      ) : (
        <div className="history-list">
          {history.map((entry) => (
            <div key={entry.id} className="history-entry">
              <div className="history-header">
                <span className="action-badge">{entry.action}</span>
                <span className="timestamp">{formatDate(entry.created_at)}</span>
              </div>
              <div className="history-details">
                <p><strong>Field:</strong> {entry.field_name || 'N/A'}</p>
                {entry.old_value && <p><strong>Old:</strong> {entry.old_value}</p>}
                {entry.new_value && <p><strong>New:</strong> {entry.new_value}</p>}
                {entry.username && <p><strong>By:</strong> {entry.username}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;
