"use client"; // Ensure this file is treated as a client-side component

import { FaTachometerAlt, FaBoxOpen, FaThList, FaShoppingCart, FaChevronUp, FaChevronDown } from 'react-icons/fa';
import Link from 'next/link'; // Import Link from 'next/link'
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Collapse, Box } from '@mui/material';
import { useState, useEffect } from 'react'; // Import useState and useEffect

type MenuItem = {
  name: string;
  path: string;
  icon: React.ReactNode; // Use React.ReactNode for JSX elements
};

const StoreSidebar: React.FC = () => {
  const [selectedPath, setSelectedPath] = useState(''); // Store the selected path
  const [openDashboard, setOpenDashboard] = useState(false); // To manage opening/closing of the Dashboard menu

  // Update the current path only on the client-side
  useEffect(() => {
    setSelectedPath(window.location.pathname); // Access window only on the client-side
  }, []);

  const menuItems: MenuItem[] = [
    { name: 'Dashboard', path: '/store/dashboard', icon: <FaTachometerAlt /> },
    { name: 'Products', path: '/store/products', icon: <FaBoxOpen /> },
    { name: 'Product Types', path: '/store/product-types', icon: <FaThList /> },
    { name: 'Orders', path: '/store/orders', icon: <FaShoppingCart /> },
    // { name: 'Orders', path: '/store/orders', icon: <FaShoppingCart /> },
  ];

  const handleDashboardClick = () => {
    setOpenDashboard(!openDashboard); // Toggle the Dashboard menu
  };

  const handleMenuClick = (path: string) => {
    setSelectedPath(path); // Update selected path on menu click
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 280,
          boxSizing: 'border-box',
          backgroundColor: 'white', // Set the background color to dark gray
          color: 'white', // Set text color to white for contrast
          padding: 2, // เพิ่ม padding ที่ตัว Drawer Paper
        },
      }}
    >
      <Typography variant="h6" sx={{ p: 2, textAlign: 'center', color: '#fff' }}>
        Store Menu
      </Typography>
      <List>
        {/* Dashboard Main Menu */}
        <Typography variant="h6" sx={{ p: 2, textAlign: 'left', color: '#3f6ad8', fontSize: 14, fontWeight: 'bold' }}>
          เมนู
        </Typography>

        <ListItemButton
          onClick={handleDashboardClick} // Toggle Dashboard submenu visibility
          sx={{
            backgroundColor: 'transparent',
            height: 40,
            mb: 1,
            display: 'flex',
            justifyContent: 'space-between', // จัดให้ไอคอนขวาไปอยู่ขวาสุด
            '&:hover': { backgroundColor: '#e0f3ff' },
          }}
        >
          {/* ไอคอนซ้าย */}
          <Box display="flex" alignItems="center">
            <ListItemIcon sx={{ color: '#000', fontWeight: 'bold', minWidth: 30 }}>
              <FaTachometerAlt style={{ color: '#6c757d', fontSize: 14 }} />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              primaryTypographyProps={{
                sx: { color: '#343a40', fontWeight: 'bold' },
              }}
            />
          </Box>

          {/* ไอคอนขวา */}
          {openDashboard ? (
            <FaChevronUp style={{ color: '#6c757d', fontSize: 14 }} />
          ) : (
            <FaChevronDown style={{ color: '#6c757d', fontSize: 14 }} />
          )}

        </ListItemButton>



        {/* Dashboard Submenu */}
        <Collapse in={openDashboard} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {menuItems.filter(item => item.path).map(item => (
              <Link key={item.path} href={item.path} passHref style={{ textDecoration: 'none' }}>
                <ListItemButton
                  component="a"
                  onClick={() => handleMenuClick(item.path)}
                  sx={{
                    ml: 5,
                    pl: 4,
                    pr: 4,
                    width: '80%',
                    height: 30,
                    backgroundColor: selectedPath === item.path ? '#e0f3ff' : 'transparent',
                    textDecoration: 'none', // ลบขีดเส้นใต้
                  }}
                >
                  <Box sx={{ height: 30, position: 'relative', left: -50, borderLeft: '3px solid #e0f3ff' }} />

                  <ListItemText
                    primary={item.name}
                    primaryTypographyProps={{
                      sx: {
                        fontWeight: selectedPath === item.path ? 'bold' : 'normal',
                        fontSize: 14,
                        color: selectedPath === item.path ? '#3f6ad8' : '#6c757d',
                        textDecoration: 'none',
                      }

                    }}
                  />
                </ListItemButton>
              </Link>
            ))}
          </List>
        </Collapse>
        {/* --------------------------------------------------------------------------------------- */}
        {/* Dashboard Main Menu */}
        <Typography variant="h6" sx={{ p: 2, textAlign: 'left', color: '#3f6ad8', fontSize: 14, fontWeight: 'bold' }}>
          UI Components
        </Typography>

        <ListItemButton
          onClick={handleDashboardClick} // Toggle Dashboard submenu visibility
          sx={{
            backgroundColor: 'transparent',
            height: 40,
            mb: 1,
            display: 'flex',
            justifyContent: 'space-between', // จัดให้ไอคอนขวาไปอยู่ขวาสุด
            '&:hover': { backgroundColor: '#e0f3ff' },
          }}
        >
          {/* ไอคอนซ้าย */}
          <Box display="flex" alignItems="center">
            <ListItemIcon sx={{ color: '#000', fontWeight: 'bold', minWidth: 30 }}>
              <FaTachometerAlt style={{ color: '#6c757d', fontSize: 14 }} />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              primaryTypographyProps={{
                sx: { color: '#343a40', fontWeight: 'bold' },
              }}
            />
          </Box>

          {/* ไอคอนขวา */}
          {openDashboard ? (
            <FaChevronUp style={{ color: '#6c757d', fontSize: 14 }} />
          ) : (
            <FaChevronDown style={{ color: '#6c757d', fontSize: 14 }} />
          )}

        </ListItemButton>



        {/* Dashboard Submenu */}
        <Collapse in={openDashboard} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {menuItems.filter(item => item.path).map(item => (
              <Link key={item.path} href={item.path} passHref style={{ textDecoration: 'none' }}>
                <ListItemButton
                  component="a"
                  onClick={() => handleMenuClick(item.path)}
                  sx={{
                    ml: 5,
                    pl: 4,
                    pr: 4,
                    width: '80%',
                    height: 30,
                    backgroundColor: selectedPath === item.path ? '#e0f3ff' : 'transparent',
                    textDecoration: 'none', // ลบขีดเส้นใต้
                  }}
                >
                   <Box sx={{ height:30,position: 'relative', left: -50, borderLeft: '3px solid #e0f3ff' }} />
                  <ListItemText
                    primary={item.name}
                    primaryTypographyProps={{
                      sx: {
                        fontWeight: selectedPath === item.path ? 'bold' : 'normal',
                        fontSize: 14,
                        color: selectedPath === item.path ? '#3f6ad8' : '#6c757d',
                        textDecoration: 'none',
                      }

                    }}
                  />
                </ListItemButton>
              </Link>
            ))}
          </List>
        </Collapse>
        {/* ----------------------------------------------------------------------------------------------------- */}

        <Typography variant="h6" sx={{ p: 2, textAlign: 'left', color: '#3f6ad8', fontSize: 14, fontWeight: 'bold' }}>
          UI Components
        </Typography>
        {/*  */}
        <Link href="/store/orders" passHref style={{ textDecoration: 'none' }}>
          <ListItemButton
            onClick={handleDashboardClick} // Toggle Dashboard submenu visibility
            sx={{
              backgroundColor: 'transparent',
              height: 40,
              mb: 1,
              display: 'flex',
              justifyContent: 'space-between', // จัดให้ไอคอนขวาไปอยู่ขวาสุด
              '&:hover': { backgroundColor: '#e0f3ff' },
            }}
          >
            <Box display="flex" alignItems="center">
              <ListItemIcon sx={{ color: '#000', fontWeight: 'bold', minWidth: 30 }}>
                <FaTachometerAlt style={{ color: '#6c757d', fontSize: 14 }} />
              </ListItemIcon>
              <ListItemText
                primary="Dashboard"
                primaryTypographyProps={{
                  sx: { color: '#343a40' },
                }}
              />
            </Box>

          </ListItemButton>
        </Link>



        {/* Orders Menu (as a separate main menu item) */}
        <Link href="/store/orders" passHref>
          <ListItemButton
            onClick={() => handleMenuClick('/store/orders')} // Update selected path on click
            sx={{
              backgroundColor: selectedPath === '/store/orders' ? '#1976d2' : 'transparent', // Blue when selected
              '&:hover': { backgroundColor: '#616161' },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}>
              <FaShoppingCart />
            </ListItemIcon>
            <ListItemText primary="Orders" sx={{ color: '#b0b0b0' }} /> {/* Set text color to gray */}
          </ListItemButton>
        </Link>

        {/* Products Menu (as a main menu item outside Dashboard) */}
        {menuItems.filter(item => item.path === '/store/products').map(item => (
          <Link key={item.path} href={item.path} passHref>
            <ListItemButton
              onClick={() => handleMenuClick(item.path)} // Update selected path on click
              sx={{
                backgroundColor: selectedPath === item.path ? '#1976d2' : 'transparent', // Blue when selected
                '&:hover': { backgroundColor: '#616161' }, // Lighter gray on hover for the products menu
              }}
            >
              <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.name} sx={{ color: '#b0b0b0' }} /> {/* Set text color to gray */}
            </ListItemButton>
          </Link>
        ))}
      </List>
    </Drawer>
  );
};

export default StoreSidebar;
