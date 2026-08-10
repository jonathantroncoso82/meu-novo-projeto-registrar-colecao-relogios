import React, { useState, useEffect } from 'react';
import './FinancialDashboard.css';

const FinancialDashboard = ({ token }) => {
  const [summary, setSummary] = useState(null);
  const [watches, setWatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3001/api/collection/summary', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch financial summary');
        }

        const data = await response.json();
        setSummary(data.summary);
        setWatches(data.watches);
        setError(null);
      } catch (err) {
        setError(err.message);
        setSummary(null);
        setWatches([]);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchSummary();
    }
  }, [token]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  if (loading) {
    return <div className="financial-dashboard"><p>Loading financial data...</p></div>;
  }

  if (error) {
    return <div className="financial-dashboard error"><p>Error: {error}</p></div>;
  }

  if (!summary) {
    return <div className="financial-dashboard"><p>No financial data available</p></div>;
  }

  const gainLossClass = summary.gain_loss >= 0 ? 'positive' : 'negative';

  return (
    <div className="financial-dashboard">
      <h2>Financial Dashboard</h2>

      <div className="summary-cards">
        <div className="card">
          <h3>Total Watches</h3>
          <p className="value">{summary.total_watches}</p>
        </div>

        <div className="card">
          <h3>Total Purchase Value</h3>
          <p className="value">{formatCurrency(summary.total_purchase_value)}</p>
        </div>

        <div className="card">
          <h3>Total Current Value</h3>
          <p className="value">{formatCurrency(summary.total_current_value)}</p>
        </div>

        <div className={`card ${gainLossClass}`}>
          <h3>Gain/Loss</h3>
          <p className="value">{formatCurrency(summary.gain_loss)}</p>
          <p className="percentage">({summary.gain_loss_percent}%)</p>
        </div>

        <div className="card">
          <h3>Average Watch Value</h3>
          <p className="value">{formatCurrency(summary.avg_watch_value)}</p>
        </div>

        <div className="card">
          <h3>Most Valuable Watch</h3>
          <p className="value">{formatCurrency(summary.most_valuable_watch)}</p>
        </div>
      </div>

      <div className="watches-breakdown">
        <h3>Watches by Value</h3>
        {watches.length === 0 ? (
          <p>No watches in collection</p>
        ) : (
          <div className="watches-table">
            <table>
              <thead>
                <tr>
                  <th>Brand</th>
                  <th>Model</th>
                  <th>Purchase Price</th>
                  <th>Current Value</th>
                  <th>Gain/Loss</th>
                </tr>
              </thead>
              <tbody>
                {watches.map((watch) => (
                  <tr key={watch.id}>
                    <td>{watch.brand}</td>
                    <td>{watch.model}</td>
                    <td>{formatCurrency(watch.purchase_price)}</td>
                    <td>{formatCurrency(watch.current_value)}</td>
                    <td className={watch.gain_loss >= 0 ? 'positive' : 'negative'}>
                      {formatCurrency(watch.gain_loss)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default FinancialDashboard;
