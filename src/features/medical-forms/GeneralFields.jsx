import React from 'react';
import { TextField, Stack, FormLabel, FormControl, Select, MenuItem } from '@mui/material';
import { Controller } from 'react-hook-form';
import { useSettings } from '../../context/SettingsContext';

const GeneralFields = ({ control }) => {
  const { t } = useSettings();

  return (
    <Stack spacing={2} sx={{ mb: 4 }}>
      <Controller
        name="patientName"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Stack spacing={1}>
            <FormLabel>{t('patientName')} *</FormLabel>
            <TextField {...field} variant="outlined" fullWidth />
          </Stack>
        )}
      />
      
      <Controller
        name="age"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Stack spacing={1}>
            <FormLabel>{t('age')} *</FormLabel>
            <TextField {...field} type="number" variant="outlined" fullWidth />
          </Stack>
        )}
      />

      <Controller
        name="gender"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Stack spacing={1}>
            <FormLabel>{t('gender')} *</FormLabel>
            <FormControl fullWidth>
              <Select {...field} displayEmpty>
                <MenuItem value="" disabled>{t('selectGender')}</MenuItem>
                <MenuItem value="male">{t('male')}</MenuItem>
                <MenuItem value="female">{t('female')}</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        )}
      />

      <Controller
        name="visitDate"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <Stack spacing={1}>
            <FormLabel>{t('visitDate')} *</FormLabel>
            <TextField {...field} type="date" variant="outlined" fullWidth InputLabelProps={{ shrink: true }} />
          </Stack>
        )}
      />

      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <Stack spacing={1}>
            <FormLabel>{t('phoneNumber')}</FormLabel>
            <TextField {...field} type="tel" variant="outlined" fullWidth />
          </Stack>
        )}
      />
    </Stack>
  );
};

export default GeneralFields;