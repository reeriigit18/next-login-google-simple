import { ListItemButton, ListItemText, Box } from '@mui/material';
import Link from 'next/link';

interface MenuItemProps {
  item: { name: string; path: string; icon: string };
  selectedPath: string;
  handleMenuClick : (path: string) => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ item, selectedPath ,handleMenuClick}) => {
  return (
    <Link href={item.path} passHref style={{ textDecoration: 'none' }}>
      <ListItemButton
        component="a"
        onClick={() => handleMenuClick(item.path)}
        sx={{
          ml: 7,
          pl: 4,
          pr: 4,
          width: '75%',
          height: 30,
          backgroundColor: selectedPath === item.path ? '#e0f3ff' : 'transparent',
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
            }
          }}
        />
      </ListItemButton>
    </Link>
  );
};

export default MenuItem;
