# Components Directory

This directory contains all the React components for the patients table application.

## Components Structure:

- **MainLayout.jsx** - Main application layout that combines all components
- **Header.jsx** - Top navigation bar with pharmacy info and user controls
- **Sidebar.jsx** - Side navigation menu with different sections
- **PatientTable.jsx** - Main patient table with search, filters, and data display
- **NewPatientModal.jsx** - Modal for adding new patients

## API Integration:

The components use the `patientApi` service from `../services/patientApi.js` for:
- Fetching patient data
- Creating new patients
- Getting dashboard statistics
- Filtering and searching patients

## Usage:

Import and use the MainLayout component in your App.js:

```jsx
import MainLayout from './components/MainLayout';

function App() {
  return <MainLayout />;
}
```
