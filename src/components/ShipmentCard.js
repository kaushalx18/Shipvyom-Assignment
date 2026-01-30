import React, { useState } from 'react';
import './ShipmentCard.css';

const ShipmentCard = ({ shipment }) => {
  const [showDetails, setShowDetails] = useState(false);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return '#28a745'; // Green
      case 'in transit':
        return '#fd7e14'; // Orange
      case 'out for delivery':
        return '#17a2b8'; // Blue
      case 'pending':
        return '#ffc107'; // Yellow
      case 'cancelled':
        return '#6c757d'; // Gray
      default:
        return '#6c757d';
    }
  };

  const formatDate = (dateString) => {
    if (dateString === 'N/A') return dateString;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleViewDetails = () => {
    setShowDetails(!showDetails);
    console.log(`Viewing details for shipment: ${shipment.trackingNumber}`, shipment);
  };

  return (
    <div className="shipment-card">
      <div className="shipment-card-header">
        <div className="tracking-info">
          <h3 className="tracking-number">{shipment.trackingNumber}</h3>
          <span 
            className="status-badge" 
            style={{ backgroundColor: getStatusColor(shipment.status) }}
          >
            {shipment.status}
          </span>
        </div>
        <button 
          className="details-button"
          onClick={handleViewDetails}
          aria-label={`${showDetails ? 'Hide' : 'View'} details for ${shipment.trackingNumber}`}
        >
          {showDetails ? 'Hide Details' : 'View Details'}
        </button>
      </div>

      <div className="shipment-card-body">
        <div className="shipment-info">
          <div className="info-item">
            <span className="info-label">Last Location:</span>
            <span className="info-value">{shipment.lastLocation}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Estimated Delivery:</span>
            <span className="info-value">{formatDate(shipment.estimatedDelivery)}</span>
          </div>
        </div>

        {showDetails && (
          <div className="shipment-details">
            <div className="details-section">
              <h4>Shipment Details</h4>
              <div className="info-item">
                <span className="info-label">Sender:</span>
                <span className="info-value">{shipment.sender}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Receiver:</span>
                <span className="info-value">{shipment.receiver}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Description:</span>
                <span className="info-value">{shipment.description}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShipmentCard;