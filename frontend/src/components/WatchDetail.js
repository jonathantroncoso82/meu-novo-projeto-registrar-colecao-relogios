import React, { useState, useEffect } from 'react';
import './WatchDetail.css';

const WatchDetail = ({ watch, isEditing, onUpdate, onCancel }) => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    reference: '',
    movement: '',
    case_material: '',
    dial_color: '',
    acquisition_date: '',
    purchase_price: '',
    notes: ''
  });

  useEffect(() => {
    if (watch) {
      setFormData({
        brand: watch.brand || '',
        model: watch.model || '',
        year: watch.year || '',
        reference: watch.reference || '',
        movement: watch.movement || '',
        case_material: watch.case_material || '',
        dial_color: watch.dial_color || '',
        acquisition_date: watch.acquisition_date || '',
        purchase_price: watch.purchase_price || '',
        notes: watch.notes || ''
      });
    }
  }, [watch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  if (!watch) {
    return null;
  }

  return (
    <div className="watch-detail">
      <div className="detail-header">
        <h2>{isEditing ? 'Edit Watch' : 'Watch Details'}</h2>
        <button className="btn-close" onClick={onCancel}>×</button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="detail-form">
          <div className="form-group">
            <label>Brand *</label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Model *</label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                min="1800"
                max={new Date().getFullYear()}
              />
            </div>

            <div className="form-group">
              <label>Reference</label>
              <input
                type="text"
                name="reference"
                value={formData.reference}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Movement</label>
              <input
                type="text"
                name="movement"
                value={formData.movement}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Case Material</label>
              <input
                type="text"
                name="case_material"
                value={formData.case_material}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Dial Color</label>
              <input
                type="text"
                name="dial_color"
                value={formData.dial_color}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Acquisition Date</label>
              <input
                type="date"
                name="acquisition_date"
                value={formData.acquisition_date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Purchase Price</label>
            <input
              type="number"
              name="purchase_price"
              value={formData.purchase_price}
              onChange={handleChange}
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Save Changes</button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      ) : (
        <div className="detail-content">
          <div className="detail-row">
            <div className="detail-item">
              <label>Brand</label>
              <p>{watch.brand}</p>
            </div>
            <div className="detail-item">
              <label>Model</label>
              <p>{watch.model}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <label>Year</label>
              <p>{watch.year || 'N/A'}</p>
            </div>
            <div className="detail-item">
              <label>Reference</label>
              <p>{watch.reference || 'N/A'}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <label>Movement</label>
              <p>{watch.movement || 'N/A'}</p>
            </div>
            <div className="detail-item">
              <label>Case Material</label>
              <p>{watch.case_material || 'N/A'}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <label>Dial Color</label>
              <p>{watch.dial_color || 'N/A'}</p>
            </div>
            <div className="detail-item">
              <label>Acquisition Date</label>
              <p>{watch.acquisition_date || 'N/A'}</p>
            </div>
          </div>

          <div className="detail-row">
            <div className="detail-item">
              <label>Purchase Price</label>
              <p>{watch.purchase_price ? `$${parseFloat(watch.purchase_price).toFixed(2)}` : 'N/A'}</p>
            </div>
          </div>

          {watch.notes && (
            <div className="detail-item full-width">
              <label>Notes</label>
              <p>{watch.notes}</p>
            </div>
          )}

          <div className="detail-meta">
            <small>Created: {new Date(watch.created_at).toLocaleDateString()}</small>
            <small>Updated: {new Date(watch.updated_at).toLocaleDateString()}</small>
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchDetail;
