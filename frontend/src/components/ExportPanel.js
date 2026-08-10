import React, { useState } from 'react';
import './ExportPanel.css';

const ExportPanel = ({ token }) => {
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('');

  const handleExport = async (format) => {
    try {
      setExporting(true);
      setMessage(null);

      const response = await fetch(`http://localhost:3001/api/export/${format}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Export failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      const timestamp = new Date().toISOString().split('T')[0];
      const filename = `watches_collection_${timestamp}.${format === 'pdf' ? 'pdf' : format === 'csv' ? 'csv' : 'json'}`;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      setMessage(`Successfully exported as ${format.toUpperCase()}`);
      setMessageType('success');
    } catch (error) {
      setMessage(`Error: ${error.message}`);
      setMessageType('error');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="export-panel">
      <h3>Export Collection</h3>
      <p className="description">Download your watch collection in various formats</p>

      <div className="export-buttons">
        <button
          className="export-btn csv-btn"
          onClick={() => handleExport('csv')}
          disabled={exporting}
        >
          <span className="icon">📊</span>
          Export as CSV
        </button>

        <button
          className="export-btn json-btn"
          onClick={() => handleExport('json')}
          disabled={exporting}
        >
          <span className="icon">📄</span>
          Export as JSON
        </button>

        <button
          className="export-btn pdf-btn"
          onClick={() => handleExport('pdf')}
          disabled={exporting}
        >
          <span className="icon">📋</span>
          Export as PDF
        </button>
      </div>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      {exporting && (
        <div className="loading">
          <p>Preparing export...</p>
        </div>
      )}
    </div>
  );
};

export default ExportPanel;
