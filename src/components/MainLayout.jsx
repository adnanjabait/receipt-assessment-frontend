// Importing React and useState hook for managing component state
import React, { useState } from 'react';

// Importing child components for the main layout
import Header from './Header';
import Sidebar from './Sidebar';
import PatientTable from './PatientTable';
import Footer from './Footer';
import NewPatientModal from './NewPatientModal';

// Importing API service to perform CRUD operations on patients
import { patientApi } from '../services/patientApi';

// Importing CSS specific to MainLayout
import './MainLayout.css';

/**
* MainLayout Component
* --------------------
* This component serves as the primary layout of the application.
* It includes Header, Sidebar, PatientTable, Footer, and modals for 
* adding or viewing patient details.  
* State is managed here to control modal visibility, selected patient,
* and table refresh triggers.
*/

const MainLayout = () => {
  // State to control visibility of the "New Patient" modal
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);


  /**
   * handleNewPatient
   * -----------------
   * Called when a new patient is submitted via NewPatientModal.
   * Creates a new patient via the API and triggers a table refresh.
   */
  const handleNewPatient = async (patientData) => {
    try {
      await patientApi.createPatient(patientData);
      setShowNewPatientModal(false); // Close modal    
    } catch (err) {
      throw new Error('患者の作成に失敗しました: ' + err.message);
    }
  };


  return (
    <div className="page-main">
      {/* Top navigation/header */}
      <Header />

      {/* Main container: Sidebar + content */}
      <div className="container">
        <Sidebar />

        {/* Main content area */}
        <div className="contents">
          {/* Patient table with selection callback */}
          <PatientTable />

          {/* Footer with add patient button */}
          <Footer onAddPatient={() => setShowNewPatientModal(true)} />
        </div>
      </div>

      {/* Conditional rendering for New Patient Modal */}
      {showNewPatientModal && (
        <NewPatientModal
          onClose={() => setShowNewPatientModal(false)}
          onSubmit={handleNewPatient}
        />
      )}

    </div>
  );
};

// Exporting the MainLayout component to be used in App.js
export default MainLayout;
 