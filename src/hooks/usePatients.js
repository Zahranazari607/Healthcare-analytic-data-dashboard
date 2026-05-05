// src/hooks/usePatients.js
import { useContext } from 'react';
import { PatientContext } from '../context/PatientContext';

export const usePatients = () => {
  const context = useContext(PatientContext);
  
  if (!context) {
    throw new Error("usePatients باید داخل PatientProvider استفاده شود");
  }
  
  return context;
};