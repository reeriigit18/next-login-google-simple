import { Typography } from '@mui/material';

interface SidebarHeaderProps {
  role: string;
}

const SidebarHeader: React.FC<SidebarHeaderProps> = ({ role }) => {
  return (
    <Typography variant="h6" sx={{ p: 2, textAlign: 'center', color: '#fff',background:'#3f6ad8',borderRadius:'5px',margin:'10px' }}>
      {role === 'store' ? 'Store Menu' : 'Admin Menu'}
    </Typography>
  );
};

export default SidebarHeader;
