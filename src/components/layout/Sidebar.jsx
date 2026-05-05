import { Drawer, List, ListItemButton, ListItemIcon } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import SettingsIcon from '@mui/icons-material/Settings'; 
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';

const Sidebar = ({ onOpenSettings }) => {
  const navigate = useNavigate();
  const { settings } = useSettings(); 

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 70,
        flexShrink: 0,
        '& .MuiDrawer-paper': { 
          width: 70, 
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRight: settings.darkMode ? '1px solid #333' : '1px solid rgba(0, 0, 0, 0.6)',
          bgcolor: settings.darkMode ? '#121212' : '#ffffff95' 
        },
      }}
    >
      <List>
        <ListItemButton onClick={() => navigate('/')} sx={{ mb: 2, borderRadius: 2 }}>
          <ListItemIcon sx={{ minWidth: 0, color: settings.darkMode ? '#ffffff' : 'rgba(0, 0, 0, 0.54)' }}>
            <HomeIcon />
          </ListItemIcon>
        </ListItemButton>

        <ListItemButton onClick={() => navigate('/dashboard')} sx={{ mb: 2, borderRadius: 2 }}>
          <ListItemIcon sx={{ minWidth: 0, color: settings.darkMode ? '#fff' : 'rgba(0, 0, 0, 0.54)' }}>
            <AnalyticsIcon />
          </ListItemIcon>
        </ListItemButton>

        <ListItemButton onClick={onOpenSettings} sx={{ borderRadius: 2 }}>
          <ListItemIcon sx={{ minWidth: 0, color: settings.darkMode ? '#fff' : 'rgba(0, 0, 0, 0.54)' }}>
            <SettingsIcon />
          </ListItemIcon>
        </ListItemButton>
      </List>
    </Drawer>
  );
};

export default Sidebar;