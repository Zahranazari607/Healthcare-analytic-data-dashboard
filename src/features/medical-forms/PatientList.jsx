import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, TextField, InputAdornment, Stack, Chip, Grid, useTheme, alpha } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { usePatients } from '../../hooks/usePatients';
import { useSettings } from '../../context/SettingsContext';

const PatientList = () => {
  const { patients } = usePatients();
  const { settings, t } = useSettings();
  const navigate = useNavigate();
  const theme = useTheme();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(settings.language === 'fa' ? 'fa-IR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const filteredPatients = patients.filter((p) => {
    const matchesSearch = p.patientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || p.diseaseType === filterType;
    return matchesSearch && matchesType;
  });

  const renderPatientCard = (p) => {
    const isHypertension = p.diseaseType === 'hypertension';
    const cardBgColor = isHypertension 
      ? (theme.palette.mode === 'dark' ? alpha(theme.palette.secondary.main, 0.15) : alpha(theme.palette.secondary.light, 0.2))
      : (theme.palette.mode === 'dark' ? alpha(theme.palette.warning.main, 0.15) : alpha(theme.palette.warning.light, 0.2));

    const borderColor = isHypertension ? theme.palette.secondary.main : theme.palette.warning.main;

    return (
      <Paper
        key={p.id}
        onClick={() => navigate(`/patient/${p.id}`)}
        elevation={0}
        sx={{
          p: 3,
          cursor: 'pointer',
          borderRadius: 3,
          border: `1px solid ${alpha(borderColor, 0.5)}`,
          backgroundColor: cardBgColor,
          transition: '0.3s',
          height: '100%',
          textAlign: 'start',
          '&:hover': { boxShadow: 3, borderColor: borderColor, transform: 'translateY(-2px)' }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {p.patientName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              {isHypertension ? t('hypertension') : t('epilepsy')}
            </Typography>
          </Box>
        </Box>

        <Stack direction="row" spacing={3} sx={{ mt: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <Typography variant="body2"><strong>{t('age')}:</strong> {p.age}</Typography>
          <Typography variant="body2"><strong>{t('gender')}:</strong> {p.gender === 'male' ? t('male') : t('female')}</Typography>
          <Typography variant="body2"><strong>{t('phone')}:</strong> {p.phone || t('na')}</Typography>
          <Typography variant="body2" sx={{ fontFamily: 'monospace', opacity: 0.7 }}>
            <strong>{t('visitDate')}:</strong> {formatDate(p.visitDate)}
          </Typography>
        </Stack>
      </Paper>
    );
  };

  return (
    <Box sx={{ mt: 4, px: { xs: 1, md: 0 } }}>
      <Typography variant="h6" sx={{ mb: 2 }}>{t('patientList')}</Typography>
      
      <Stack direction="column" spacing={2} sx={{ mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder={t('search')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: theme.palette.mode === 'dark' ? 'primary.light' : 'primary.main' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              backgroundColor: theme.palette.mode === 'dark' ? '#1c1c1c' : '#fff',
              '& fieldset': { borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.2)', borderWidth: '1.5px' },
              '&:hover fieldset': { borderColor: 'primary.main' },
              '&.Mui-focused fieldset': { borderColor: 'primary.main' }
            }
          }}
        />
        
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Chip label={t('all')} onClick={() => setFilterType('all')} color="primary" variant={filterType === 'all' ? 'filled' : 'outlined'} clickable />
          <Chip label={t('hypertension')} onClick={() => setFilterType('hypertension')} color="secondary" variant={filterType === 'hypertension' ? 'filled' : 'outlined'} clickable />
          <Chip label={t('epilepsy')} onClick={() => setFilterType('epilepsy')} color="warning" variant={filterType === 'epilepsy' ? 'filled' : 'outlined'} clickable />
        </Stack>
      </Stack>

      <Paper 
        elevation={0} 
        sx={{ 
          p: 3, 
          borderRadius: 4, 
          bgcolor: theme.palette.mode === 'dark' ? '#0a0a0a' : 'grey.50',
          border: '1px solid',
          borderColor: 'divider'
        }}
      >
        {settings.viewMode === 'grid' ? (
          <Grid container spacing={2}>
            {filteredPatients.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                {renderPatientCard(p)}
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {filteredPatients.map((p) => renderPatientCard(p))}
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default PatientList;