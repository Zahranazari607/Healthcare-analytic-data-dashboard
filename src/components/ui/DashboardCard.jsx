// src/components/ui/DashboardCard.jsx
import { Paper } from '@mui/material';

const DashboardCard = ({ children, title }) => {
  return (
    <Paper 
      elevation={0} // سایه نرم
      sx={{ 
        p: 3, 
        borderRadius: 4, // لبه‌های گرد مدرن
        border: '1px solid #e0e0e0', // خط دور ملایم
        backgroundColor: '#ffffff',
        mb: 3 // فاصله از پایین
      }}
    >
      {title && <h3 style={{ marginTop: 0, color: '#333' }}>{title}</h3>}
      {children}
    </Paper>
  );
};

export default DashboardCard;