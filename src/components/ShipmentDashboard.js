import React, { useState, useEffect } from 'react';
import ShipmentCard from './ShipmentCard';
import { fetchShipments } from '../data/mockShipments';
import './ShipmentDashboard.css';

const ShipmentDashboard = () => {
  const [shipments, setShipments] = useState([]);
  const [filteredShipments, setFilteredShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('trackingNumber');

  useEffect(() => {
    loadShipments();
  }, []);

  useEffect(() => {
    filterAndSortShipments();
  }, [shipments, statusFilter, sortBy]);

  const loadShipments = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchShipments();
      setShipments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortShipments = () => {
    let filtered = [...shipments];

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(shipment => 
        shipment.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'trackingNumber':
          return a.trackingNumber.localeCompare(b.trackingNumber);
        case 'status':
          return a.status.localeCompare(b.status);
        case 'estimatedDelivery':
          // Handle 'N/A' dates
          if (a.estimatedDelivery === 'N/A' && b.estimatedDelivery === 'N/A') return 0;
          if (a.estimatedDelivery === 'N/A') return 1;
          if (b.estimatedDelivery === 'N/A') return -1;
          return new Date(a.estimatedDelivery) - new Date(b.estimatedDelivery);
        case 'sender':
          return a.sender.localeCompare(b.sender);
        default:
          return 0;
      }
    });

    setFilteredShipments(filtered);
  };

  const getUniqueStatuses = () => {
    const statuses = [...new Set(shipments.map(shipment => shipment.status))];
    return statuses.sort();
  };

  const handleRetry = () => {
    loadShipments();
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading shipment data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2 className="error-title">Error Loading Shipments</h2>
          <p className="error-message">{error}</p>
          <button className="retry-button" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Shipment Status Dashboard</h1>
        <p className="dashboard-subtitle">
          Track and manage your logistics shipments in real-time
        </p>
      </header>

      <div className="dashboard-controls">
        <div className="filter-section">
          <label htmlFor="status-filter" className="filter-label">
            Filter by Status:
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Statuses</option>
            {getUniqueStatuses().map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="sort-section">
          <label htmlFor="sort-select" className="sort-label">
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="trackingNumber">Tracking Number</option>
            <option value="status">Status</option>
            <option value="estimatedDelivery">Estimated Delivery</option>
            <option value="sender">Sender</option>
          </select>
        </div>
      </div>

      <div className="shipments-summary">
        <div className="summary-item">
          <span className="summary-number">{filteredShipments.length}</span>
          <span className="summary-label">
            {statusFilter === 'all' ? 'Total Shipments' : `${statusFilter} Shipments`}
          </span>
        </div>
      </div>

      <div className="shipments-container">
        {filteredShipments.length === 0 ? (
          <div className="no-shipments">
            <div className="no-shipments-icon">📦</div>
            <h3>No shipments found</h3>
            <p>
              {statusFilter === 'all' 
                ? 'No shipments are currently available.' 
                : `No shipments with status "${statusFilter}" found.`
              }
            </p>
          </div>
        ) : (
          <div className="shipments-grid">
            {filteredShipments.map(shipment => (
              <ShipmentCard key={shipment.id} shipment={shipment} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShipmentDashboard;