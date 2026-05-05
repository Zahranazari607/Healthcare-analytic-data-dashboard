import { Box, Typography, Container, Divider, Grid, Stack, IconButton } from '@mui/material';
import { 
  GitHub, LinkedIn, Email, Phone, MedicalServices, Instagram, Facebook, X 
} from '@mui/icons-material';
import { useSettings, themeConfigs } from "../../context/SettingsContext";

const Footer = () => {
  const { settings } = useSettings();
  const isEn = settings.language === 'en';
  
  const isDark = themeConfigs[settings.theme]?.mode === 'dark';

  const socialIconStyle = {
    transition: '0.3s',
    '&:hover': { 
      color: 'primary.main', 
      transform: 'translateY(-4px)' 
    }
  };

  return (
    <Box 
      component="footer" 
      sx={{ 
        py: 6, 
        px: 2, 
        mt: 'auto', 
        backgroundColor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
        borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'}`
      }}
    >
      <Box sx={{
        position: 'absolute', top: -100, right: -100, width: 300, height: 300,
        background: isDark 
          ? 'radial-gradient(circle, rgba(144, 202, 249, 0.05) 0%, transparent 70%)' 
          : 'radial-gradient(circle, rgba(25, 118, 210, 0.05) 0%, transparent 70%)',
        filter: 'blur(50px)', zIndex: 0, pointerEvents: 'none'
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={4} justifyContent="space-between">
          
          <Grid item xs={12} md={5}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
              <MedicalServices sx={{ color: 'primary.main', fontSize: 30 }} />
              <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: '0.5px' }}>
                {isEn ? "Medical Dashboard" : "داشبورد پزشکی"}
              </Typography>
            </Stack>
            
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
              {isEn 
                ? "Efficient tools for medical researchers. Manage patient data and track clinical insights with ease."
                : "ابزاری کارآمد برای پژوهشگران پزشکی. مدیریت آسان داده‌های بیماران و تحلیل دقیق شاخص‌های بالینی."}
            </Typography>
            
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <IconButton size="small" component="a" href="https://github.com/Zahranazari607" target="_blank" sx={socialIconStyle}>
                <GitHub fontSize="small" />
              </IconButton>
              <IconButton size="small" component="a" href="https://www.linkedin.com/in/zahra-nazari-29aa07333/" target="_blank" sx={socialIconStyle}>
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton size="small" component="a" href="https://www.instagram.com/zar_design6733/" target="_blank" sx={socialIconStyle}>
                <Instagram fontSize="small" />
              </IconButton>
              <IconButton size="small" component="a" href="https://www.facebook.com/profile.php?id=100085397432649" target="_blank" sx={socialIconStyle}>
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" component="a" href="https://x.com/Zahrana70554346" target="_blank" sx={socialIconStyle}>
                <X fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 3 }}>
              {isEn ? "Contact Details" : "اطلاعات تماس"}
            </Typography>
            <Stack spacing={2.5}>
              {/* ایمیل */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ bgcolor: 'action.hover', p: 1, borderRadius: '10px', display: 'flex' }}>
                  <Email fontSize="small" color="primary" />
                </Box>
                <Typography 
                  variant="body2" 
                  color="primary" component="a" 
                  href="mailto:nazariz673@gmail.com"
                  sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                >
                  nazariz673@gmail.com
                </Typography>
              </Box>

              {/* شماره تلفن */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ bgcolor: 'action.hover', p: 1, borderRadius: '10px', display: 'flex' }}>
                  <Phone fontSize="small" color="primary" />
                </Box>
                <Typography variant="body2" color="text.secondary" dir="ltr">
                  0782714769
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, opacity: 0.6 }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {isEn 
              ? `© ${new Date().getFullYear()} Medical Dashboard. All rights reserved.` 
              : `© ${new Date().getFullYear()} داشبورد پزشکی. تمامی حقوق محفوظ است.`}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            {isEn ? "Developed by Zahra Nazari" : "توسعه توسط زهرا نظری"}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;