import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Paper, Typography, Button, MenuItem, FormControl, Select, Box, FormLabel } from '@mui/material';
import { usePatients } from '../../hooks/usePatients';
import { useSettings } from '../../context/SettingsContext';
import GeneralFields from './GeneralFields';
import EpilepsyFields from './EpilepsyFields';
import HypertensionFields from './HypertensionFields';

const MedicalForm = () => {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      patientName: '', 
      age: '', 
      gender: '',
      visitDate: '', 
      phone: '',
      systolic: '', 
      diastolic: '', 
      seizureFrequency: ''
    }
  });
  
  const { addPatient } = usePatients();
  const { t } = useSettings();
  const [diseaseType, setDiseaseType] = useState('none');

  const onSubmit = (data) => {
    addPatient({ ...data, diseaseType, id: Date.now() });
    reset();
  };

  return (
    <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e0e0e0' }}>
      <Typography variant="h6" sx={{ mb: 3 }}>{t('medicalRecordForm')}</Typography>
      
      <Box sx={{ mb: 3 }}>
        <FormLabel sx={{ mb: 1, display: 'block' }}>{t('selectDisease')}</FormLabel>
        <FormControl fullWidth>
          <Select value={diseaseType} onChange={(e) => setDiseaseType(e.target.value)}>
            <MenuItem value="none">--</MenuItem>
            <MenuItem value="hypertension">{t('hypertension')}</MenuItem>
            <MenuItem value="epilepsy">{t('epilepsy')}</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <form onSubmit={handleSubmit(onSubmit)}>
        <GeneralFields control={control} />
        
        {diseaseType === 'hypertension' && <HypertensionFields control={control} />}
        {diseaseType === 'epilepsy' && <EpilepsyFields control={control} />}
        
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 3, borderRadius: 2 }}>
          {t('saveToDb')}
        </Button>
      </form>
    </Paper>
  );
};

export default MedicalForm;