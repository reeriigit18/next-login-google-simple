import { useMediaQuery } from "@mui/material";

// Hook เพื่อตรวจสอบว่าเป็นอุปกรณ์มือถือหรือไม่
export const useIsMobile = () => {
  return useMediaQuery("(max-width: 768px)");
};
