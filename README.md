# Shipment Status Dashboard

A modern, responsive React.js application for tracking and managing logistics shipments. Built as part of a technical assessment for a Frontend Intern position at a leading logistics courier service.

## 🚀 Features

### Core Functionality
- **Real-time Shipment Tracking**: Display shipment status with visual indicators
- **Interactive Dashboard**: Clean, intuitive interface for operations teams
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Status Filtering**: Filter shipments by status (Pending, In Transit, Out for Delivery, Delivered, Cancelled)
- **Smart Sorting**: Sort by tracking number, status, estimated delivery, or sender
- **Detailed View**: Expandable cards showing comprehensive shipment information

### Technical Features
- **Mock API Integration**: Simulated network requests with loading states
- **Error Handling**: Graceful error handling with retry functionality
- **Loading States**: Professional loading indicators during data fetch
- **Accessibility**: ARIA labels and keyboard navigation support
- **Modern CSS**: Clean styling with hover effects and animations

## 📦 Shipment Data Structure

Each shipment contains the following information:
- **ID**: Unique identifier
- **Tracking Number**: Unique tracking code (e.g., "LS2024001")
- **Status**: Current shipment status with color coding
- **Last Location**: Current or last known location
- **Estimated Delivery**: Expected delivery date
- **Sender**: Origin facility or company
- **Receiver**: Destination recipient
- **Description**: Package contents description

## 🎨 Status Color Coding

- **Delivered**: Green (#28a745) - Package successfully delivered
- **In Transit**: Orange (#fd7e14) - Package in movement
- **Out for Delivery**: Blue (#17a2b8) - Package out for final delivery
- **Pending**: Yellow (#ffc107) - Package awaiting processing
- **Cancelled**: Gray (#6c757d) - Shipment cancelled

## 🛠️ Technology Stack

- **Framework**: React.js (Create React App)
- **Styling**: Modern CSS with CSS Grid and Flexbox
- **State Management**: React Hooks (useState, useEffect)
- **Data Handling**: Mock API with Promise-based async operations
- **Version Control**: Git with clear commit history
- **Browser Support**: Modern browsers (Chrome, Firefox, Edge, Safari)

## 📱 Responsive Design

The application adapts seamlessly across different screen sizes:

- **Mobile (< 768px)**: Single column layout, stacked controls
- **Tablet (768px - 1024px)**: Two-column grid, optimized touch targets
- **Desktop (> 1024px)**: Multi-column grid, enhanced spacing

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kaushalx18/Shipvyom-Assignment
   cd shipment-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📁 Project Structure

```
shipment-dashboard/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── ShipmentDashboard.js    # Main dashboard component
│   │   ├── ShipmentDashboard.css   # Dashboard styles
│   │   ├── ShipmentCard.js         # Individual shipment card
│   │   └── ShipmentCard.css        # Card component styles
│   ├── data/
│   │   └── mockShipments.js        # Mock data and API simulation
│   ├── App.js                      # Root application component
│   ├── App.css                     # Global application styles
│   └── index.js                    # Application entry point
├── package.json
└── README.md
```

## 🎯 Design Decisions

### Component Architecture
- **Separation of Concerns**: Dashboard logic separated from card presentation
- **Reusable Components**: ShipmentCard can be used in different contexts
- **Single Responsibility**: Each component has a clear, focused purpose

### State Management
- **Local State**: Used React hooks for component-level state management
- **Derived State**: Filtering and sorting computed from base shipment data
- **Error Boundaries**: Graceful error handling with user-friendly messages

### Styling Approach
- **CSS Modules Alternative**: Separate CSS files for component isolation
- **Mobile-First**: Responsive design starting from mobile breakpoints
- **Accessibility**: Focus states, ARIA labels, and semantic HTML

### Data Handling
- **Mock API**: Simulates real-world API behavior with delays and error states
- **Promise-based**: Async/await pattern for clean asynchronous code
- **Error Simulation**: 10% chance of API failure to test error handling

## 🔧 Customization

### Adding New Shipment Statuses
1. Update the mock data in `src/data/mockShipments.js`
2. Add color mapping in `ShipmentCard.js` `getStatusColor()` function
3. Update CSS if needed for new status styling

### Modifying API Behavior
- Adjust delay timing in `fetchShipments()` function
- Change error probability for testing
- Add new mock shipment data

### Styling Customization
- Modify CSS custom properties for theme colors
- Adjust breakpoints in media queries
- Update component-specific styles in respective CSS files

## 🚧 Future Enhancements

### Potential Features
- **Real API Integration**: Connect to actual logistics API
- **Advanced Filtering**: Date range, location-based filters
- **Search Functionality**: Search by tracking number or recipient
- **Export Capabilities**: CSV/PDF export of shipment data
- **Real-time Updates**: WebSocket integration for live updates
- **User Authentication**: Role-based access control
- **Notifications**: Push notifications for status changes

### Technical Improvements
- **TypeScript**: Add type safety and better developer experience
- **Testing**: Unit tests with Jest and React Testing Library
- **Performance**: Virtual scrolling for large datasets
- **PWA**: Progressive Web App capabilities
- **Internationalization**: Multi-language support

## 🐛 Known Issues

- Mock API occasionally fails (by design) - use retry button
- Date formatting assumes US locale
- No persistence - data resets on page refresh

## 📝 Development Notes

### Challenges Faced
1. **Responsive Design**: Ensuring optimal layout across all device sizes
2. **State Management**: Coordinating filtering, sorting, and loading states
3. **Error Handling**: Creating user-friendly error experiences
4. **Performance**: Optimizing re-renders during filtering/sorting

### Solutions Implemented
1. **CSS Grid/Flexbox**: Flexible layouts that adapt to screen size
2. **useEffect Dependencies**: Proper dependency arrays for state synchronization
3. **Error Boundaries**: Graceful degradation with retry mechanisms
4. **Memoization Opportunities**: Identified areas for future optimization

## 📄 License

This project is created for educational and assessment purposes.

## 👥 Contact

For questions about this technical assessment, please contact the development team.

---

**Built with ❤️ for logistics excellence**
