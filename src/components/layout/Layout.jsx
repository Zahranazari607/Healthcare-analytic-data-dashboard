import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import SettingsPanel from '../SettingsPanel';
import { Box } from '@mui/material';

const Layout = ({ children }) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      
      {/* Navbar در بالا */}
      <Navbar />
      
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        <Sidebar onOpenSettings={() => setIsSettingsOpen(true)} />
        
        <Box component="main" sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, mt: 8 }}>
          
          <Box sx={{ flexGrow: 1, p: 3 }}>
            {children}
          </Box>
          <Footer />
        </Box>
      </Box>
      
      <SettingsPanel 
        open={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </Box>
  );
};

export default Layout;