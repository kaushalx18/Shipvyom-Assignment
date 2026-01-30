// Mock shipment data for the logistics dashboard
export const mockShipments = [
  {
    id: 1,
    trackingNumber: "LS2024001",
    status: "Delivered",
    lastLocation: "Customer Address - New Delhi, ND",
    estimatedDelivery: "2024-01-25",
    sender: "Amazon Warehouse ND",
    receiver: "Kaushal Singh",
    description: "Electronics Package"
  },
  {
    id: 2,
    trackingNumber: "LS2024002",
    status: "In Transit",
    lastLocation: "Distribution Center - Jaipur, RJ",
    estimatedDelivery: "2024-01-30",
    sender: "Best Buy Distribution",
    receiver: "Yogesh Hiranandani",
    description: "Home Appliances"
  },
  {
    id: 3,
    trackingNumber: "LS2024003",
    status: "Out for Delivery",
    lastLocation: "Local Delivery Hub - Bihar, BH",
    estimatedDelivery: "2024-01-28",
    sender: "Target Fulfillment Center",
    receiver: "Altaf Raja",
    description: "Clothing & Accessories"
  },
  {
    id: 4,
    trackingNumber: "LS2024004",
    status: "Pending",
    lastLocation: "Origin Warehouse - Pune, MH",
    estimatedDelivery: "2024-02-02",
    sender: "REI Distribution",
    receiver: "Shivam singh",
    description: "Outdoor Equipment"
  },
  {
    id: 5,
    trackingNumber: "LS2024005",
    status: "Cancelled",
    lastLocation: "Processing Center - Dallas, TX",
    estimatedDelivery: "N/A",
    sender: "Walmart Fulfillment",
    receiver: "Govardhan",
    description: "Grocery Items"
  }
];

// Simulate API call with loading and error states
export const fetchShipments = () => {
  return new Promise((resolve, reject) => {
    // Simulate network delay
    setTimeout(() => {
      // Simulate occasional API failure (10% chance)
      if (Math.random() < 0.1) {
        reject(new Error('Failed to fetch shipment data. Please try again.'));
      } else {
        resolve(mockShipments);
      }
    }, 1500); // 1.5 second delay to show loading state
  });
};