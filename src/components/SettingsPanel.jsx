import { Drawer, Box, Typography, Divider, ToggleButton, ToggleButtonGroup, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { ViewModule, ViewList } from '@mui/icons-material';
import { useSettings, themeConfigs } from '../context/SettingsContext';

const SettingsPanel = ({ open, onClose }) => {
  const { settings, dispatch, t } = useSettings();

  if (!settings) return null;

  const isEn = settings.language === 'en';

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={{ width: 300, p: 3 }} dir={isEn ? 'ltr' : 'rtl'}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>{t('settings')}</Typography>
        <Divider sx={{ mb: 3 }} />

        {/* Language Selection */}
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>{t('language')}</Typography>
        <ToggleButtonGroup
          value={settings.language}
          exclusive
          size="small"
          fullWidth
          sx={{ mb: 3 }}
          onChange={(e, next) => next && dispatch({ type: 'SET_LANGUAGE', payload: next })}
        >
          <ToggleButton value="en">English</ToggleButton>
          <ToggleButton value="fa">فارسی</ToggleButton>
        </ToggleButtonGroup>

        {/* Theme Selection - تم‌های جدید */}
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>{t('theme')}</InputLabel>
          <Select 
            value={settings.theme} 
            label={t('theme')}
            onChange={(e) => dispatch({ type: 'SET_THEME', payload: e.target.value })}
          >
            {Object.keys(themeConfigs).map((key) => (
              <MenuItem key={key} value={key}>{themeConfigs[key].name}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* View Mode */}
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>{t('viewMode')}</Typography>
        <ToggleButtonGroup
          value={settings.viewMode}
          exclusive
          size="small"
          fullWidth
          onChange={(e, next) => next && dispatch({ type: 'SET_VIEW_MODE', payload: next })}
        >
          <ToggleButton value="grid"><ViewModule sx={{ mr: 1 }} /> {t('grid')}</ToggleButton>
          <ToggleButton value="list"><ViewList sx={{ mr: 1 }} /> {t('list')}</ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Drawer>
  );
};
export default SettingsPanel;