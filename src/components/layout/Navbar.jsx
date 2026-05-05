import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { 
  AppBar, Toolbar, Typography, IconButton, Box, Select, 
  MenuItem, Menu, ListItemIcon 
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LanguageIcon from '@mui/icons-material/Language';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person'; 
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { settings, dispatch, t } = useSettings();
  const { setIsLoggedIn } = useAuth();
  const navigate = useNavigate();
  
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleProfile = () => {
    handleClose();
    navigate('/profile'); 
  };

  const handleLogout = () => {
    handleClose();
    setIsLoggedIn(false);
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {t('dashboard')} 
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
          <LanguageIcon sx={{ mr: 1 }} />
          <Select
            value={settings.language}
            onChange={(e) => dispatch({ type: 'SET_LANGUAGE', payload: e.target.value })}
            variant="standard"
            sx={{ color: 'white', '& .MuiSvgIcon-root': { color: 'white' } }}
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="fa">فارسی</MenuItem>
            <MenuItem value="ps">پشتو</MenuItem>
          </Select>
        </Box>

        <IconButton color="inherit" onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
          {settings.darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        <IconButton onClick={handleMenu} color="inherit" sx={{ ml: 1 }}>
          <AccountCircleIcon />
        </IconButton>
        
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <MenuItem onClick={handleProfile}>
            <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
            {t('profile') || 'Profile'}
          </MenuItem>
          
          <MenuItem onClick={handleLogout}>
            <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
            {t('logout') || 'Logout'}
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;