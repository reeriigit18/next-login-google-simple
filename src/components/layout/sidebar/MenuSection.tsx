import { ListItemButton, ListItemIcon, ListItemText, Collapse, Box } from '@mui/material';
import { FaChevronUp, FaChevronDown } from 'react-icons/fa';
import { FaBoxOpen, FaTachometerAlt, FaThList, FaShoppingCart } from 'react-icons/fa'; // Import icons
import MenuItem from './MenuItem';

interface MenuSectionProps {
  section: {
    page: string;
    menu: { name: string; path: string; icon: string }[];
    icon: string;
  };
  openSections: { [key: string]: boolean };
  handleSectionToggle: (section: string) => void;
  selectedPath: string;
  handleMenuClick : (path: string) => void;
}

const iconMapping: { [key: string]:  React.ReactNode } = {
  FaBoxOpen: <FaBoxOpen />,
  FaTachometerAlt: <FaTachometerAlt />,
  FaThList: <FaThList />,
  FaShoppingCart: <FaShoppingCart />,
};

const MenuSection: React.FC<MenuSectionProps> = ({ section, openSections, handleSectionToggle, selectedPath,handleMenuClick }) => {
  const renderIcon = (iconName: string) => iconMapping[iconName] || null; // Map the icon name to the actual component

  return (
    <div>
      <ListItemButton
        onClick={() => handleSectionToggle(section.page)}
        sx={{
          backgroundColor: 'transparent',
          height: 40,
          mb: 1,
          ml:2,
          mr:2,
          display: 'flex',
          justifyContent: 'space-between',
          '&:hover': { backgroundColor: '#e0f3ff' },
        }}
      >
        <Box display="flex" alignItems="center">
          <ListItemIcon sx={{ color: '#000', fontWeight: 'bold', minWidth: 30 }}>
            {renderIcon(section.icon)} {/* Use renderIcon for the section icon */}
          </ListItemIcon>
          <ListItemText
            primary={section.page}
            primaryTypographyProps={{ sx: { color: '#343a40', fontWeight: 'bold' } }}
          />
        </Box>

        {openSections[section.page] ? (
          <FaChevronUp style={{ color: '#6c757d', fontSize: 14 }} />
        ) : (
          <FaChevronDown style={{ color: '#6c757d', fontSize: 14 }} />
        )}
      </ListItemButton>

      <Collapse in={openSections[section.page]} timeout="auto" unmountOnExit>
        <Box component="div">
          {section.menu.map((item) => (
            <MenuItem key={item.path} item={item} selectedPath={selectedPath} handleMenuClick={handleMenuClick} />
          ))}
        </Box>
      </Collapse>
    </div>
  );
};

export default MenuSection;
