import React, { useState } from 'react';
import './WatchForm.css';

const WatchForm = ({ onSubmit }) => {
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

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.brand.trim()) {
      newErrors.brand = 'Brand is required';
    }

    if (!formData.model.trim()) {
      newErrors.model = 'Model is required';
    }

    if (formData.year && (isNaN(formData.year) || formData.year < 1800 || formData.year > new Date().getFullYear())) {
      newErrors.year = 'Invalid year';
    }

    if (formData.purchase_price && isNaN(formData.purchase_price)) {
      newErrors.purchase_price = 'Invalid price';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
    setFormData({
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
    setErrors({});
  };

  return (
    <form className="watch-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h3>Basic Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="brand">Brand *</label>
            <input
              id="brand"
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="e.g., Rolex, Omega"
              className={errors.brand ? 'error' : ''}
            />
            {errors.brand && <span className="error-message">{errors.brand}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="model">Model *</label>
            <input
              id="model"
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g., Submariner, Speedmaster"
              className={errors.model ? 'error' : ''}
            />
            {errors.model && <span className="error-message">{errors.model}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Technical Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="year">Year</label>
            <input
              id="year"
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="e.g., 2020"
              min="1800"
              max={new Date().getFullYear()}
              className={errors.year ? 'error' : ''}
            />
            {errors.year && <span className="error-message">{errors.year}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reference">Reference</label>
            <input
              id="reference"
              type="text"
              name="reference"
              value={formData.reference}
              onChange={handleChange}
              placeholder="e.g., 116610LN"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="movement">Movement</label>
            <input
              id="movement"
              type="text"
              name="movement"
              value={formData.movement}
              onChange={handleChange}
              placeholder="e.g., Automatic, Quartz"
            />
          </div>

          <div className="form-group">
            <label htmlFor="case_material">Case Material</label>
            <input
              id="case_material"
              type="text"
              name="case_material"
              value={formData.case_material}
              onChange={handleChange}
              placeholder="e.g., Stainless Steel, Gold"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dial_color">Dial Color</label>
          <input
            id="dial_color"
            type="text"
            name="dial_color"
            value={formData.dial_color}
            onChange={handleChange}
            placeholder="e.g., Black, Blue"
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Acquisition Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="acquisition_date">Acquisition Date</label>
            <input
              id="acquisition_date"
              type="date"
              name="acquisition_date"
              value={formData.acquisition_date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="purchase_price">Purchase Price</label>
            <input
              id="purchase_price"
              type="number"
              name="purchase_price"
              value={formData.purchase_price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={errors.purchase_price ? 'error' : ''}
            />
            {errors.purchase_price && <span className="error-message">{errors.purchase_price}</span>}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Additional Information</h3>
        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Add any additional notes about this watch..."
            rows="4"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Add Watch</button>
      </div>
    </form>
  );
};

export default WatchForm;
