"use client"; 

import React from 'react';
import { useRouter } from 'next/navigation';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  TextField, 
  Button, 
  Divider,
  IconButton,
  useMediaQuery
} from '@mui/material';
import { Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';

const Footer: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const router = useRouter();
  
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        py: 6,
        borderTop: '1px solid',
        borderColor: 'divider',
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid >
            <Typography 
              variant="h6" 
              component="div"
              sx={{ 
                fontWeight: 700,
                color: 'primary.main',
                mb: 2
              }}
            >
              OrderEase
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              The modern online ordering platform connecting stores and customers in a seamless experience.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small">
                <Facebook />
              </IconButton>
              <IconButton size="small">
                <Twitter />
              </IconButton>
              <IconButton size="small">
                <Instagram />
              </IconButton>
              <IconButton size="small">
                <LinkedIn />
              </IconButton>
            </Box>
          </Grid>
          
          <Grid >
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Platform
            </Typography>
            <Box component="ul" sx={{ p: 0, listStyle: 'none', m: 0 }}>
              {['About', 'Services', 'Contact', 'FAQ'].map((item) => (
                <Box component="li" key={item} sx={{ mb: 1 }}>
                  <Typography 
                    onClick={() => router.push(`/${item.toLowerCase()}`)}
                    sx={{ 
                      cursor: 'pointer',
                      textDecoration: 'none', 
                      color: 'inherit',
                      fontSize: '0.875rem',
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
          
          <Grid >
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Legal
            </Typography>
            <Box component="ul" sx={{ p: 0, listStyle: 'none', m: 0 }}>
              {['Terms', 'Privacy', 'Cookies', 'Licenses'].map((item) => (
                <Box component="li" key={item} sx={{ mb: 1 }}>
                  <Typography 
                    onClick={() => router.push(`/${item.toLowerCase()}`)}
                    sx={{ 
                      cursor: 'pointer',
                      textDecoration: 'none', 
                      color: 'inherit',
                      fontSize: '0.875rem',
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
          
          <Grid >
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Subscribe to our newsletter
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 1 }}>
              <TextField
                size="small"
                label="Email address"
                variant="outlined"
                fullWidth={isMobile}
              />
              <Button 
                variant="contained" 
                disableElevation
                sx={{ 
                  whiteSpace: 'nowrap',
                  minWidth: isMobile ? '100%' : 'auto' 
                }}
              >
                Subscribe
              </Button>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
              By subscribing you agree to our Privacy Policy.
            </Typography>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 4 }} />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexDirection: isMobile ? 'column' : 'row' }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} OrderEase. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: isMobile ? 2 : 0 }}>
            <Typography variant="body2" onClick={() => router.push('/terms')} sx={{ cursor: 'pointer', color: 'text.secondary', textDecoration: 'none' }}>
              Terms
            </Typography>
            <Typography variant="body2" onClick={() => router.push('/privacy')} sx={{ cursor: 'pointer', color: 'text.secondary', textDecoration: 'none' }}>
              Privacy
            </Typography>
            <Typography variant="body2" onClick={() => router.push('/cookies')} sx={{ cursor: 'pointer', color: 'text.secondary', textDecoration: 'none' }}>
              Cookies
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;