// src/features/dashboard/AnalyticsChart.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Grid, Typography, Box, Chip, Button } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload'; 
import { usePatients } from '../../hooks/usePatients';
import { useSettings } from '../../context/SettingsContext';
import { getDiseaseStats } from '../../utils/analytics';
import { exportToCSV } from '../../utils/exportUtils'; 

const getAgeGroup = (age) => {
  if (age < 30) return '0-29';
  if (age < 50) return '30-49';
  return '50+';
};

const getDiseaseColor = (name) => {
  switch (name) {
    case 'Hypertension': return '#8b5cf6'; // بنفش
    case 'Epilepsy': return '#eab308';      // زرد
    case 'Male': return '#3b82f6';          // آبی برای جنسیت
    case 'Female': return '#ec4899';        // صورتی برای جنسیت
    default: return '#94a3b8';              // خاکستری
  }
};

const AnalyticsChart = () => {
  const { patients } = usePatients();
  const { t } = useSettings(); 
  const rawData = getDiseaseStats(patients);

  const data = rawData.map(item => ({
    ...item,
    name: item.name === 'فشار خون' ? 'Hypertension' : item.name === 'صرع' ? 'Epilepsy' : 'Other'
  }));

  const ageGroups = { '0-29': { name: '0-29', Hypertension: 0, Epilepsy: 0 }, '30-49': { name: '30-49', Hypertension: 0, Epilepsy: 0 }, '50+': { name: '50+', Hypertension: 0, Epilepsy: 0 } };
  patients.forEach(p => {
    const group = getAgeGroup(p.age);
    if (p.diseaseType === 'hypertension') ageGroups[group].Hypertension += 1;
    else if (p.diseaseType === 'epilepsy') ageGroups[group].Epilepsy += 1;
  });
  const ageData = Object.values(ageGroups).filter(item => item.Hypertension > 0 || item.Epilepsy > 0);

  const genderData = [
    { name: 'Male', value: patients.filter(p => p.gender === 'male').length },
    { name: 'Female', value: patients.filter(p => p.gender === 'female').length }
  ];

  const highRiskPatients = patients.filter(p => 
    (p.diseaseType === 'hypertension' && Number(p.systolic) > 140) ||
    (p.diseaseType === 'epilepsy' && Number(p.seizureFrequency) > 3)
  );

  if (patients.length === 0) return <Typography sx={{ p: 2, textAlign: 'center' }}>No data available for analysis.</Typography>;

  const squarePaperStyle = {
    p: 2,
    border: '1px solid #e0e0e0',
    borderRadius: 3,
    height: '420px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minWidth: '300px'
  };

  return (
    <Box sx={{ flexGrow: 1, mt: 3, px: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Clinical Analytics Dashboard</Typography>
        <Button 
          variant="contained" 
          startIcon={<FileDownloadIcon />} 
          onClick={() => exportToCSV(patients, t)} 
        >
          {t('export')}
        </Button>
      </Box>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={squarePaperStyle}>
            <Typography variant="subtitle2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 1 }}>Disease by Age Group</Typography>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={ageData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Hypertension" stackId="a" fill={getDiseaseColor('Hypertension')} />
                <Bar dataKey="Epilepsy" stackId="a" fill={getDiseaseColor('Epilepsy')} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={squarePaperStyle}>
            <Typography variant="subtitle2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 1 }}>Disease Percentage (Pie Chart)</Typography>
            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getDiseaseColor(entry.name)} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* ردیف دوم */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={squarePaperStyle}>
            <Typography variant="subtitle2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 1 }}>Overall Distribution</Typography>
            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} label>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getDiseaseColor(entry.name)} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ ...squarePaperStyle, justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Clinical Summary</Typography>
            <Typography variant="body1">Total Patients: <strong>{patients.length}</strong></Typography>
            <Typography variant="body1">High Risk: <strong>{highRiskPatients.length}</strong></Typography>
            <Typography variant="body1">
              Avg Age: <strong>{patients.length > 0 ? (patients.reduce((acc, p) => acc + Number(p.age), 0) / patients.length).toFixed(1) : 0}</strong>
            </Typography>
          </Paper>
        </Grid>

        {/* ردیف سوم */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ ...squarePaperStyle, overflow: 'hidden' }}>
            <Typography variant="subtitle2" sx={{ textAlign: 'center', color: 'error.main', mb: 2 }}>High-Risk Patients</Typography>
            <TableContainer sx={{ maxHeight: '350px', overflowY: 'auto' }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'error.50' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Age</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Risk</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {highRiskPatients.length > 0 ? (
                    highRiskPatients.map((p, index) => (
                      <TableRow key={index}>
                        <TableCell>{p.patientName}</TableCell>
                        <TableCell>{p.age}</TableCell>
                        <TableCell>
                          <Chip label={p.diseaseType === 'hypertension' ? 'Hyper' : 'Epilepsy'} size="small" color={p.diseaseType === 'hypertension' ? 'secondary' : 'warning'} />
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>{p.diseaseType === 'hypertension' ? `${p.systolic} mmHg` : `${p.seizureFrequency} Seizures`}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow><TableCell colSpan={4} align="center">No high-risk patients found.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={squarePaperStyle}>
            <Typography variant="subtitle2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 1 }}>Gender Distribution</Typography>
            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie data={genderData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getDiseaseColor(entry.name)} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsChart;