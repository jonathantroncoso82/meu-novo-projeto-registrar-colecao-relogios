import React, { useState, useEffect } from 'react';
import './WatchDetail.css';
import HistoryPanel from './HistoryPanel';

const WatchDetail = ({ watch, token, onBack, onWatchUpdated }) => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(watch);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [valuation, setValuation] = useState(null);

  useEffect(() => {
    const fetchValuation = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/watches/${watch.id}/valuation`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setValuation(data);
        }
      } catch (err) {
        console.error('Error fetching valuation:', err);
      }
    };

    fetchValuation();
  }, [watch.id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('price') || name.includes('year') ? parseFloat(value) || value : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:3001/api/watches/${watch.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to update watch');
      }

      setEditMode(false);
      setError(null);
      onWatchUpdated();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this watch?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`http://localhost:3001/api/watches/${watch.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete watch');
      }

      onWatchUpdated();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value || 0);
  };

  return (
    <div className="watch-detail">
      <button className="back-btn" onClick={onBack}>← Back</button>

      {error && <div className="error-message">{error}</div>}

      {editMode ? (
        <form onSubmit={handleSubmit} className="edit-form">
          <h2>Edit Watch</h2>

          <div className="form-group">
            <label>Brand</label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Model</label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Reference</label>
            <input
              type="text"
              name="reference"
              value={formData.reference || ''}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Year Acquired</label>
            <input
              type="number"
              name="year_acquired"
              value={formData.year_acquired || ''}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Condition</label>
            <select name="condition" value={formData.condition || ''} onChange={handleChange}>
              <option value="">Select condition</option>
              <option value="Excellent">Excellent</option>
              <option value="Very Good">Very Good</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
            </select>
          </div>

          <div className="form-group">
            <label>Movement Type</label>
            <input
              type="text"
              name="movement_type"
              value={formData.movement_type || ''}
              onChange={handleChange}
              placeholder="e.g., Automatic, Manual, Quartz"
            />
          </div>

          <div className="form-group">
            <label>Case Material</label>
            <input
              type="text"
              name="case_material"
              value={formData.case_material || ''}
              onChange={handleChange}
              placeholder="e.g., Stainless Steel, Gold, Titanium"
            />
          </div>

          <div className="form-group">
            <label>Dial Color</label>
            <input
              type="text"
              name="dial_color"
              value={formData.dial_color || ''}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Purchase Price ($)</label>
            <input
              type="number"
              name="purchase_price"
              value={formData.purchase_price || ''}
              onChange={handleChange}
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Current Value ($)</label>
            <input
              type="number"
              name="current_value"
              value={formData.current_value || ''}
              onChange={handleChange}
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes || ''}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setEditMode(false)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="detail-view">
          <div className="detail-header">
            <h2>{formData.brand} {formData.model}</h2>
            <div className="detail-actions">
              <button className="btn btn-primary" onClick={() => setEditMode(true)}>
                Edit
              </button>
              <button className="btn btn-danger" onClick={handleDelete} disabled={loading}>
                Delete
              </button>
            </div>
          </div>

          <div className="detail-content">
            <div className="detail-section">
              <h3>Basic Information</h3>
              {formData.image_url && (
                <img src={formData.image_url} alt={`${formData.brand} ${formData.model}`} className="watch-image" />
              )}
              <p><strong>Reference:</strong> {formData.reference || 'N/A'}</p>
              <p><strong>Year Acquired:</strong> {formData.year_acquired || 'N/A'}</p>
              <p><strong>Condition:</strong> {formData.condition || 'N/A'}</p>
            </div>

            <div className="detail-section">
              <h3>Technical Details</h3>
              <p><strong>Movement:</strong> {formData.movement_type || 'N/A'}</p>
              <p><strong>Case Material:</strong> {formData.case_material || 'N/A'}</p>
              <p><strong>Dial Color:</strong> {formData.dial_color || 'N/A'}</p>
            </div>

            {valuation && (
              <div className="detail-section financial">
                <h3>Valuation</h3>
                <p><strong>Purchase Price:</strong> {formatCurrency(valuation.purchase_price)}</p>
                <p><strong>Current Value:</strong> {formatCurrency(valuation.current_value)}</p>
                <p className={valuation.gain_loss >= 0 ? 'positive' : 'negative'}>
                  <strong>Gain/Loss:</strong> {formatCurrency(valuation.gain_loss)} ({valuation.gain_loss_percent}%)
                </p>
              </div>
            )}

            {formData.notes && (
              <div className="detail-section">
                <h3>Notes</h3>
                <p>{formData.notes}</p>
              </div>
            )}
          </div>

          <HistoryPanel watchId={watch.id} token={token} />
        </div>
      )}
    </div>
  );
};

export default WatchDetail;
