
import { Box, Drawer, List, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import { useRole } from '@/context/RoleContext';
import MenuSection from './MenuSection';
import SidebarHeader from './SidebarHeader';

// Interface สำหรับเมนู
interface Menu {
  name: string;
  path: string;
  icon: string;
}

interface MenuSectionType {
  page: string;
  type: 'เมนู' | 'ฟอร์ม' | 'คำสั่งซื้อ'| 'ร้านค้า' | 'สิทธ์'; // ประเภทของเมนู
  menu: Menu[];
  icon: string;
}

const Sidebar: React.FC = () => {
  const { role } = useRole();
  const [selectedPath, setSelectedPath] = useState<string>('');
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    setSelectedPath(window.location.pathname);
  }, []);

  const handleMenuClick = (path: string) => {
    setSelectedPath(path);
  };

  // ตัวอย่างข้อมูลเมนู
  const storeMenuItems: MenuSectionType[] = [
    {
      page: 'Dashboard', 
      type: 'เมนู',
      menu: [
        { name: 'Dashboard', path: '/store/dashboard', icon: 'FaTachometerAlt' },
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
      ],
      icon: 'FaBoxOpen' 
    },
    {
      page: 'Products', 
      type: 'เมนู',
      menu: [
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/store/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/store/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    },
    {
      page: 'ProductsType', 
      type: 'ฟอร์ม',
      menu: [
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/store/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/store/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    },
    {
      page: 'Order', 
      type: 'คำสั่งซื้อ',
      menu: [
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/store/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/store/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    }
  ];

  const adminMenuItems: MenuSectionType[] = [
    {
      page: 'Dashboard', 
      type: 'เมนู',
      menu: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: 'FaTachometerAlt' },
        { name: 'Products', path: '/admin/products', icon: 'FaBoxOpen' },
      ],
      icon: 'FaBoxOpen' 
    },
    {
      page: 'Products', 
      type: 'เมนู',
      menu: [
        { name: 'Products', path: '/admin/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/admin/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/admin/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    },
    {
      page: 'จัดการร้านค้า', 
      type: 'ฟอร์ม',
      menu: [
        { name: 'ประเภทร้านค้า', path: '/admin/types', icon: 'FaBoxOpen' },
        { name: 'สไตล์ร้านค้า', path: '/admin/styles', icon: 'FaThList' },
        { name: 'สถานะร้านค้า', path: '/admin/status', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    }, 
    {
      page: 'จัดการผู้ใช้', 
      type: 'ฟอร์ม',
      menu: [
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/store/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/store/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    }, 
    {
      page: 'จัดการสิทธ์', 
      type: 'ฟอร์ม',
      menu: [
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/store/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/store/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    }, 
    
    {
      page: 'จัดการสิทธ์ของผู้ใช้', 
      type: 'สิทธ์',
      menu: [
        { name: 'Products', path: '/store/products', icon: 'FaBoxOpen' },
        { name: 'Product Types', path: '/store/product-types', icon: 'FaThList' },
        { name: 'Orders', path: '/store/orders', icon: 'FaShoppingCart' },
      ],
      icon: 'FaTachometerAlt' 
    }, 
    
  ];

  const handleSectionToggle = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const menuItems = role === 'store' ? storeMenuItems : adminMenuItems;

  // ฟังก์ชันกรองเมนูตามประเภท
  const filterMenuItemsByType = (type: string) => {
    return menuItems.filter(item => item.type === type);
  };

  // กรองเมนูตามประเภท
  const menuTypes = ['เมนู', 'ฟอร์ม', 'คำสั่งซื้อ','ร้านค้า', 'สิทธ์'];

  return (
    <Drawer variant="permanent" sx={{ width: 240, flexShrink: 0, '& .MuiDrawer-paper': { width: 280, boxSizing: 'border-box' } }}>
      
      <List>
      <SidebarHeader role={role} />
        {menuTypes.map((type) => {
          const filteredMenuItems = filterMenuItemsByType(type);
          if (filteredMenuItems.length > 0) {
            return (
              <Box key={type}>
                <Typography variant="h6" sx={{ p: 2, textAlign: 'left', color: '#3f6ad8', fontSize: 14, fontWeight: 'bold' }}>
                  {type}
                </Typography>
                {filteredMenuItems.map((section) => (
                  <MenuSection
                    key={section.page}
                    section={section}
                    openSections={openSections}
                    handleSectionToggle={handleSectionToggle}
                    selectedPath={selectedPath}
                    handleMenuClick={handleMenuClick}
                  />
                ))}
              </Box>
            );
          }
          return null;
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;
