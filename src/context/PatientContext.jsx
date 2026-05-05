// src/context/PatientContext.jsx
import { createContext, useState, useEffect } from 'react';

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const [patients, setPatients] = useState(() => {
    const savedData = localStorage.getItem('medical_patients');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('medical_patients', JSON.stringify(patients));
  }, [patients]);

  const addPatient = (patient) => {
    setPatients((prev) => [...prev, patient]);
  };

  const deletePatient = (id) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  const updatePatient = (id, updatedData) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  return (
    <PatientContext.Provider value={{ patients, addPatient, deletePatient, updatePatient }}>
      {children}
    </PatientContext.Provider>
  );
};