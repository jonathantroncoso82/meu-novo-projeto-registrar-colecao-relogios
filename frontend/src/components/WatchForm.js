import React, { useState, useEffect } from 'react';
import './WatchForm.css';

function WatchForm({ watch, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    reference: '',
    movement: '',
    case_material: '',
    dial_color: '',
    year_acquired: '',
    purchase_price: '',
    current_value: '',
    condition: 'good',
    notes: '',
    image_url: '',
  });

  useEffect(() => {
    if (watch) {
      setFormData(watch);
    }
  }, [watch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="watch-form-overlay">
      <div className="watch-form-container">
        <div className="form-header">
          <h2>{watch ? 'Edit Watch' : 'Add New Watch'}</h2>
          <button className="btn-close" onClick={onCancel}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="watch-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="brand">Brand *</label>
              <input
                id="brand"
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="model">Model *</label>
              <input
                id="model"
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reference">Reference</label>
              <input
                id="reference"
                type="text"
                name="reference"
                value={formData.reference}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="movement">Movement</label>
              <input
                id="movement"
                type="text"
                name="movement"
                value={formData.movement}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="case_material">Case Material</label>
              <input
                id="case_material"
                type="text"
                name="case_material"
                value={formData.case_material}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="dial_color">Dial Color</label>
              <input
                id="dial_color"
                type="text"
                name="dial_color"
                value={formData.dial_color}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="year_acquired">Year Acquired</label>
              <input
                id="year_acquired"
                type="number"
                name="year_acquired"
                value={formData.year_acquired}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="condition">Condition</label>
              <select
                id="condition"
                name="condition"
                value={formData.condition}
                onChange={handleChange}
              >
                <option value="mint">Mint</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="purchase_price">Purchase Price</label>
              <input
                id="purchase_price"
                type="number"
                name="purchase_price"
                value={formData.purchase_price}
                onChange={handleChange}
                step="0.01"
              />
            </div>
            <div className="form-group">
              <label htmlFor="current_value">Current Value</label>
              <input
                id="current_value"
                type="number"
                name="current_value"
                value={formData.current_value}
                onChange={handleChange}
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="image_url">Image URL</label>
            <input
              id="image_url"
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {watch ? 'Update Watch' : 'Add Watch'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default WatchForm;
