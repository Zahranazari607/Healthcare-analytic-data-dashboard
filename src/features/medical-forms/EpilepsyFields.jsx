import React from 'react';
import { TextField } from '@mui/material';
import { Controller } from 'react-hook-form';
import { useSettings } from '../../context/SettingsContext';

const EpilepsyFields = ({ control }) => {
  const { t } = useSettings();
  return (
    <Controller
      name="seizureFrequency"
      control={control}
      render={({ field }) => (
        <TextField 
          {...field} 
          fullWidth 
          label={t('seizureFreq')} 
          variant="outlined" 
          type="number"
        />
      )}
    />
  );
};

export default EpilepsyFields;