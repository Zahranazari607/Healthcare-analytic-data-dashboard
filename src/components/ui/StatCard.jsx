// src/components/ui/StatCard.jsx
import { Paper, Typography } from '@mui/material';

const StatCard = ({ title, value, unit, color }) => (
  <Paper sx={{ p: 3, borderRadius: 3, borderLeft: `6px solid ${color}`, height: '100%' }}>
    <Typography variant="body2" color="text.secondary" gutterBottom>{title}</Typography>
    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
      {value} <Typography component="span" variant="h6">{unit}</Typography>
    </Typography>
  </Paper>
);

export default StatCard;