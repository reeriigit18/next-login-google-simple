// src/app/home/page.tsx
'use client';
import React from 'react';
import Link from 'next/link';
import { Box, Button, Container, Grid, Typography, Paper, TextField, Stack } from '@mui/material';
import { Search, Store, Inventory, LocalShipping, CheckCircle } from '@mui/icons-material';

const HomePage = () => {
  const features = [
    {
      icon: <Store fontSize="large" color="primary" />,
      title: 'Browse Stores',
      description: 'Discover a variety of stores offering unique products and services.',
    },
    {
      icon: <Inventory fontSize="large" color="primary" />,
      title: 'Order Products',
      description: 'Select from thousands of items and place orders with just a few clicks.',
    },
    {
      icon: <LocalShipping fontSize="large" color="primary" />,
      title: 'Fast Delivery',
      description: 'Get your orders delivered quickly to your doorstep.',
    },
    {
      icon: <CheckCircle fontSize="large" color="primary" />,
      title: 'Quality Guaranteed',
      description: 'All products and services meet our high quality standards.',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid >
              <Typography
                variant="h2"
                component="h1"
                fontWeight="bold"
                gutterBottom
                sx={{
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                  letterSpacing: '-0.5px',
                }}
              >
                The Simple Way to Order
                <Box component="span" sx={{ color: 'secondary.main' }}>
                  {' '}
                  Online
                </Box>
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.9,
                  maxWidth: '600px',
                  fontSize: { xs: '1rem', md: '1.25rem' },
                }}
              >
                Connect with stores, browse products, and place orders with just a few clicks. All from one
                convenient platform.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  component={Link}
                  href="/products"
                  variant="contained"
                  size="large"
                  color="secondary"
                  sx={{
                    py: 1.5,
                    px: 3,
                    borderRadius: 2,
                    fontWeight: 600,
                  }}
                >
                  Browse Products
                </Button>
                <Button
                  component={Link}
                  href="/signup"
                  variant="outlined"
                  size="large"
                  sx={{
                    py: 1.5,
                    px: 3,
                    borderRadius: 2,
                    fontWeight: 600,
                    borderColor: 'primary.contrastText',
                    color: 'primary.contrastText',
                    '&:hover': {
                      borderColor: 'primary.contrastText',
                      opacity: 0.9,
                    },
                  }}
                >
                  Sign Up Free
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Search Section */}
      <Container maxWidth="md" sx={{ mt: -4, position: 'relative', zIndex: 10 }}>
        <Paper
          elevation={3}
          sx={{
            p: 3,
            borderRadius: 2,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Search sx={{ color: 'text.secondary', mr: 1 }} />
            <TextField
              fullWidth
              placeholder="Search for stores or products..."
              variant="standard"
              InputProps={{
                disableUnderline: true,
              }}
              sx={{
                '& .MuiInputBase-root': {
                  bgcolor: 'transparent',
                  fontSize: '1rem',
                },
              }}
            />
          </Box>
          <Button variant="contained" disableElevation sx={{ py: 1, px: 3 }}>
            Search
          </Button>
        </Paper>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="overline" component="div" color="primary" fontWeight="medium" gutterBottom>
            WHY CHOOSE US
          </Typography>
          <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
            The OrderEase Advantage
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto' }}>
            Our platform offers a seamless experience for both customers and store owners.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid  key={index}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 3,
                }}
              >
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">{feature.description}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8 }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" component="h2" fontWeight="bold" gutterBottom>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
              Join thousands of users on the OrderEase platform today
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                component={Link}
                href="/signup"
                variant="contained"
                size="large"
                color="secondary"
                sx={{
                  py: 1.5,
                  px: 3,
                  borderRadius: 2,
                  fontWeight: 600,
                }}
              >
                Sign Up Free
              </Button>
              <Button
                component={Link}
                href="/contact"
                variant="outlined"
                size="large"
                sx={{
                  py: 1.5,
                  px: 3,
                  borderRadius: 2,
                  fontWeight: 600,
                  borderColor: 'white',
                  color: 'white',
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Contact Us
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
