// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import App from './App';
import { PatientProvider } from './context/PatientContext';
import { theme } from './theme/theme';
import './styles.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PatientProvider>
        <App />
      </PatientProvider>
    </ThemeProvider>
  </React.StrictMode>,
);