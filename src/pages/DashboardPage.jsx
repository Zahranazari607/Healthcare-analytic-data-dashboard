import React from 'react';
import { Container, Grid, Paper, Typography } from '@mui/material';
import { usePatients } from '../hooks/usePatients';
import { useSettings } from '../context/SettingsContext';
import { getBloodPressureStats, getSeizureStats } from '../utils/analytics';
import AnalyticsChart from '../features/dashboard/AnalyticsChart';

const DashboardPage = () => {
  const { patients } = usePatients();
  const { t } = useSettings();
  
  const bpStats = getBloodPressureStats(patients);
  const seizureStats = getSeizureStats(patients);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* ردیف اول: کارت‌های آمار */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
            <Typography variant="subtitle2" color="text.secondary">{t('avgSystolic')}</Typography>
            <Typography variant="h5" sx={{ mt: 1 }}>{bpStats.avgSystolic}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
            <Typography variant="subtitle2" color="text.secondary">{t('avgDiastolic')}</Typography>
            <Typography variant="h5" sx={{ mt: 1 }}>{bpStats.avgDiastolic}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
            <Typography variant="subtitle2" color="text.secondary">{t('totalSeizures')}</Typography>
            <Typography variant="h5" sx={{ mt: 1 }}>{seizureStats.totalSeizures}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* ردیف دوم: نمودار و جدول تحلیل */}
      <AnalyticsChart />
    </Container>
  );
};

export default DashboardPage;