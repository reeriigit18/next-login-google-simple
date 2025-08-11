import { Box, Toolbar, Typography, Avatar } from "@mui/material";
import StoreIcon from "@mui/icons-material/Store";
interface HeaderPageProps {
  pageName: string;
}

export default function HeaderPage({ pageName }: HeaderPageProps) {

  return (
    <>
      <Box
        position="static"
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.45)", // ทำให้ขาวขึ้นเล็กน้อย
          borderBottom: "1px solid #e0e0e0",
          px: 3,
          py: 2,
          backdropFilter: "blur(10px)", // เพิ่ม blur ให้ดู modern
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Left side: Logo & Title */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                background: "#fff",
                width: 50,
                height: 50,
                boxShadow: 3,
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                },
              }}
            >
              <StoreIcon sx={{ fontSize: 30, color: "#1976d2" }} />
            </Box>

            <Box>
              <Typography
                variant="h6"
                component="div"
                sx={{ fontWeight: 600, color: "#1976d2" }}
              >
               {pageName}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Welcome to your store control panel.
              </Typography>
            </Box>
          </Box>

          {/* Right side: Avatar */}
          <Avatar
            alt="Store Owner"
            src="/static/images/avatar/1.jpg"
            sx={{
              width: 44,
              height: 44,
              border: "2px solid #1976d2",
              cursor: "pointer",
              transition: "0.3s",
              "&:hover": {
                boxShadow: 3,
              },
            }}
          />
        </Toolbar>
      </Box>

    
    </>
  );
}
