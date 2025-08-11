"use client";

import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Avatar,
} from "@mui/material";

// Reusable PerformanceCard Component
export default function PerformanceCard({
    title,
    amount,
    icon,
    avatarColor,
    textColor,
    trendIcon,
    trendText,
    trendColor,
  }: any) {
    return (
      <Box  sx={{ p: 3,  width: '100%' }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: avatarColor, color: textColor, width: 56, height: 56 }}>
            {icon}
          </Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#777' }}>{title}</Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>{amount}</Typography>
            <Typography color={trendColor} display="flex" alignItems="center" sx={{ mt: 1 }}>
              {trendIcon}
              {trendText}
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  }