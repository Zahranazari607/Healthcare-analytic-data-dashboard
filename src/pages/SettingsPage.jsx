import React from 'react';
import { Box, Typography, Switch, FormControlLabel, Select, MenuItem, Paper, Container, FormControl, InputLabel } from '@mui/material';
import { useSettings } from '../context/SettingsContext';

const SettingsPage = () => {
  const { settings, dispatch, t } = useSettings();

  if (!settings) {
    return <Box sx={{ p: 3 }}>Loading...</Box>;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>{t('settings')}</Typography>
      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e0e0e0' }}>
        
        {/* تغییر تم */}
        <FormControlLabel 
          control={
            <Switch 
              checked={!!settings.darkMode} 
              onChange={() => dispatch({ type: 'TOGGLE_THEME' })} 
            />
          } 
          label={t('darkMode')} 
          sx={{ mb: 3, display: 'block' }}
        />

        {/* تغییر زبان */}
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Language</InputLabel>
          <Select 
            value={settings.language || 'en'} 
            onChange={(e) => dispatch({ type: 'SET_LANGUAGE', payload: e.target.value })}
            label="Language"
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="fa">فارسی</MenuItem>
            <MenuItem value="ps">پشتو</MenuItem>
          </Select>
        </FormControl>

        {/* تغییر نمایش */}
        <FormControl fullWidth>
          <InputLabel>{t('viewMode')}</InputLabel>
          <Select 
            value={settings.viewMode || 'grid'} 
            onChange={(e) => dispatch({ type: 'SET_VIEW_MODE', payload: e.target.value })}
            label={t('viewMode')}
          >
            <MenuItem value="list">{t('list')}</MenuItem>
            <MenuItem value="grid">{t('grid')}</MenuItem>
          </Select>
        </FormControl>

      </Paper>
    </Container>
  );
};
export default SettingsPage;