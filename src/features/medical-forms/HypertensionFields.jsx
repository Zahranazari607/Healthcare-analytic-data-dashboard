import React from 'react';
import { TextField, Box } from '@mui/material';
import { Controller } from 'react-hook-form';
import { useSettings } from '../../context/SettingsContext';

const HypertensionFields = ({ control }) => {
  const { t } = useSettings();
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Controller
        name="systolic"
        control={control}
        render={({ field }) => (
          <TextField {...field} fullWidth label={t('systolic')} variant="outlined" type="number" />
        )}
      />
      <Controller
        name="diastolic"
        control={control}
        render={({ field }) => (
          <TextField {...field} fullWidth label={t('diastolic')} variant="outlined" type="number" />
        )}
      />
    </Box>
  );
};

export default HypertensionFields;