import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import PatientTable from './PatientTable';
import Footer from './Footer';
import NewPatientModal from './NewPatientModal';
import PatientDetailsModal from './PatientDetailsModal';
import { patientApi } from '../services/patientApi';
import './MainLayout.css';

const MainLayout = () => {
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showPatientDetails, setShowPatientDetails] = useState(false);

  const handleNewPatient = async (patientData) => {
    try {
      await patientApi.createPatient(patientData);
      setShowNewPatientModal(false);
      setRefreshTrigger(prev => prev + 1); // Trigger refresh in PatientTable
    } catch (err) {
      throw new Error('患者の作成に失敗しました: ' + err.message);
    }
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setShowPatientDetails(true);
  };

  const handleClosePatientDetails = () => {
    setShowPatientDetails(false);
    setSelectedPatient(null);
  };

  const handleUpdatePatient = async (updatedPatientData) => {
    try {
      await patientApi.updatePatient(selectedPatient.id, updatedPatientData);
      setSelectedPatient(updatedPatientData); // Update the selected patient data
      setRefreshTrigger(prev => prev + 1); // Trigger refresh in PatientTable
    } catch (err) {
      throw new Error('患者の更新に失敗しました: ' + err.message);
    }
  };

  return (
    <div className="page-main">
      <Header />
      <div className="container">
        <Sidebar />
        <div className="contents">
          <PatientTable            
            onPatientSelect={handlePatientSelect}
          />
          <Footer onAddPatient={() => setShowNewPatientModal(true)} />
        </div>
      </div>

      {/* New Patient Modal */}
      {showNewPatientModal && (
        <NewPatientModal
          onClose={() => setShowNewPatientModal(false)}
          onSubmit={handleNewPatient}
        />
      )}

      {/* Patient Details Modal */}
      {showPatientDetails && (
        <PatientDetailsModal
          patient={selectedPatient}
          onClose={handleClosePatientDetails}
          onUpdate={handleUpdatePatient}
        />
      )}
    </div>
  );
};

export default MainLayout;
