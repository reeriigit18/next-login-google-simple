'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // Use next/navigation for newer Next.js versions
// Your other imports
import { useSession, signOut } from 'next-auth/react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Container,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText
} from '@mui/material';
import { ShoppingCart, Menu as MenuIcon } from '@mui/icons-material';
import UserProfilePopup from '../../small-component/profile/UserProfilePopup';
import HeaderUserInfo from '../../small-component/profile/HeaderUserInfo';
import SettingsIconWithPopup from '../../small-component/setting/SettingsIconWithPopup';

const Header: React.FC = () => {
  const [openProfilePopup, setOpenProfilePopup] = useState(false); // 🔵 popup state
  const { data: session } = useSession();
  const router = useRouter();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSignOut = async () => {
    // Placeholder for sign-out logic
    handleMenuClose();
    router.push('/');
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navItems = [
    { name: 'Home', path: '/user/home' },
    { name: 'Stores', path: '/user/stores' },
    { name: 'Products', path: '/products' },
    { name: 'Setting', path: '/setting' }
  ];

  const roleBasedItems = () => {
    // Placeholder for role-based navigation items (if needed)
    return [];
  };

  const allNavItems = [...navItems, ...roleBasedItems()];

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="xl">
          <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', p: { xs: 0 } }}>
            <Box>
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'primary.main',
                textDecoration: 'none',
                letterSpacing: '-0.5px'
              }}
              onClick={() => router.push('/')}
            >
              OrderEase
            </Typography>
            {!isMobile && (
              <>

                <Box sx={{ display: 'flex', gap: 2, mx: 4, flexGrow: 1 }}>
                  {allNavItems.map((item) => (
                    <Button
                      key={item.name}
                      color="inherit"
                      onClick={() => router.push(item.path)}
                    >
                      {item.name}
                    </Button>
                  ))}
                </Box>
              </>
            )}
            {/* setting */}
           <SettingsIconWithPopup/>
            {/*  */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton component="a" href="/cart" color="inherit">
                <Badge badgeContent={0} color="primary">
                  <ShoppingCart />
                </Badge>
              </IconButton>
              <HeaderUserInfo session={session} router={router} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>

              {isMobile && (
                <IconButton
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  onClick={handleMobileMenuToggle}
                  sx={{ mf: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              )}

            </Box>
          </Toolbar>
        </Container>

        <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
      >
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {allNavItems.map((item) => (
              <ListItem key={item.name} disablePadding>
                <ListItemButton
                  onClick={() => {
                    router.push(item.path);
                    handleMobileMenuToggle();
                  }}
                >
                  <ListItemText primary={item.name} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      </AppBar>

      
    </>
  );
};

export default Header;
