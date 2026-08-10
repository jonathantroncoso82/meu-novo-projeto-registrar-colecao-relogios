import React from 'react';
import './WatchList.css';

function WatchList({ watches, onEdit, onDelete }) {
  if (watches.length === 0) {
    return (
      <div className="empty-state">
        <p>No watches in your collection yet. Add your first watch!</p>
      </div>
    );
  }

  return (
    <div className="watch-list">
      <div className="watches-grid">
        {watches.map((watch) => (
          <div key={watch.id} className="watch-card">
            {watch.image_url && (
              <div className="watch-image">
                <img src={watch.image_url} alt={`${watch.brand} ${watch.model}`} />
              </div>
            )}
            <div className="watch-content">
              <h3>{watch.brand}</h3>
              <p className="model">{watch.model}</p>
              
              {watch.reference && <p><strong>Reference:</strong> {watch.reference}</p>}
              {watch.movement && <p><strong>Movement:</strong> {watch.movement}</p>}
              {watch.case_material && <p><strong>Case:</strong> {watch.case_material}</p>}
              {watch.dial_color && <p><strong>Dial:</strong> {watch.dial_color}</p>}
              {watch.year_acquired && <p><strong>Year:</strong> {watch.year_acquired}</p>}
              {watch.condition && <p><strong>Condition:</strong> {watch.condition}</p>}
              
              <div className="watch-values">
                {watch.purchase_price && (
                  <p><strong>Purchase:</strong> ${parseFloat(watch.purchase_price).toFixed(2)}</p>
                )}
                {watch.current_value && (
                  <p><strong>Current Value:</strong> ${parseFloat(watch.current_value).toFixed(2)}</p>
                )}
              </div>
              
              {watch.notes && <p className="notes"><strong>Notes:</strong> {watch.notes}</p>}
            </div>
            
            <div className="watch-actions">
              <button className="btn-edit" onClick={() => onEdit(watch)}>Edit</button>
              <button className="btn-delete" onClick={() => onDelete(watch.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WatchList;
