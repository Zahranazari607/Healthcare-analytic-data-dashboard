import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Button, Divider, Grid, TextField, MenuItem, Select, FormControl } from '@mui/material';
import { usePatients } from '../../hooks/usePatients';
import { useSettings } from '../../context/SettingsContext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';

const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patients, deletePatient, updatePatient } = usePatients();
  const { t } = useSettings();
  
  const patient = patients.find((p) => p.id === parseInt(id));
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(patient);

  if (!patient) return <Typography>بیمار یافت نشد.</Typography>;

  const handleSave = () => {
    updatePatient(patient.id, editData);
    setIsEditing(false);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>{t('back')}</Button>
        <Box>
          <Button 
            startIcon={isEditing ? <SaveIcon /> : <EditIcon />} 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)} 
            variant="contained" 
            sx={{ mr: 1, borderRadius: 2 }}
          >
            {isEditing ? t('save') : t('edit')}
          </Button>
          <Button startIcon={<DeleteIcon />} color="error" onClick={() => { deletePatient(patient.id); navigate('/'); }}>{t('delete')}</Button>
        </Box>
      </Box>

      <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e0e0e0' }}>
        {isEditing ? (
          <TextField fullWidth label={t('patientName')} value={editData.patientName} onChange={(e) => setEditData({...editData, patientName: e.target.value})} sx={{ mb: 3 }} />
        ) : (
          <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>{patient.patientName}</Typography>
        )}
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary">{t('age')}</Typography>
            {isEditing ? (
              <TextField fullWidth type="number" value={editData.age} onChange={(e) => setEditData({...editData, age: e.target.value})} />
            ) : (
              <Typography variant="body1">{patient.age}</Typography>
            )}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary">{t('gender')}</Typography>
            {isEditing ? (
              <FormControl fullWidth>
                <Select value={editData.gender || ''} onChange={(e) => setEditData({...editData, gender: e.target.value})}>
                  <MenuItem value="male">{t('male')}</MenuItem>
                  <MenuItem value="female">{t('female')}</MenuItem>
                </Select>
              </FormControl>
            ) : (
              <Typography variant="body1">{patient.gender === 'male' ? t('male') : t('female')}</Typography>
            )}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary">{t('selectDisease')}</Typography>
            {isEditing ? (
              <FormControl fullWidth>
                <Select value={editData.diseaseType} onChange={(e) => setEditData({...editData, diseaseType: e.target.value})}>
                  <MenuItem value="hypertension">{t('hypertension')}</MenuItem>
                  <MenuItem value="epilepsy">{t('epilepsy')}</MenuItem>
                </Select>
              </FormControl>
            ) : (
              <Typography variant="body1">{patient.diseaseType === 'hypertension' ? t('hypertension') : t('epilepsy')}</Typography>
            )}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary">{t('visitDate')}</Typography>
            {isEditing ? (
              <TextField fullWidth type="date" value={editData.visitDate} onChange={(e) => setEditData({...editData, visitDate: e.target.value})} InputLabelProps={{ shrink: true }} />
            ) : (
              <Typography variant="body1">{patient.visitDate}</Typography>
            )}
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary">{t('phone')}</Typography>
            {isEditing ? (
              <TextField fullWidth value={editData.phone} onChange={(e) => setEditData({...editData, phone: e.target.value})} />
            ) : (
              <Typography variant="body1">{patient.phone || t('na')}</Typography>
            )}
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};
export default PatientDetail;