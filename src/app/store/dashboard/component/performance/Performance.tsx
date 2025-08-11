"use client";
import { Divider } from '@mui/material';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Avatar,
} from "@mui/material";
import StoreIcon from "@mui/icons-material/Store";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SavingsIcon from "@mui/icons-material/Savings";
import { green, red, blue } from "@mui/material/colors";
import PerformanceCard from './PerformanceCard';


// Define the data structure
const performanceData = [
  {
    title: 'Cash Deposits',
    amount: '1.7M',
    icon: <SavingsIcon sx={{ fontSize: 30 }} />,
    avatarColor: red[100],
    textColor: red[600],
    trendIcon: <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} />,
    trendText: '54.1% less earnings',
    trendColor: 'error',
  },
  {
    title: 'Invested Dividends',
    amount: '9M',
    icon: '🎓', // You can use any custom icon here.
    avatarColor: blue[100],
    textColor: blue[700],
    trendIcon: <TrendingDownIcon fontSize="small" sx={{ mr: 0.5 }} />,
    trendText: '14.1% growth rate',
    trendColor: 'info.main',
  },
  {
    title: 'Capital Gains',
    amount: '$563',
    icon: <StoreIcon sx={{ fontSize: 30 }} />,
    avatarColor: green[100],
    textColor: green[800],
    trendIcon: <TrendingUpIcon fontSize="small" sx={{ mr: 0.5 }} />,
    trendText: 'Increased by 7.35%',
    trendColor: 'success.main',
  },
];


export default function Performance({ }) {
  return (
    <>
      <Box height={20} />
      <Box sx={{
        p: 4, padding: 2,
        boxShadow: 3,  // ระดับเงา (1-24)
        backgroundColor: 'white',
      }}>
        {/* Header */}
        <Typography sx={{ mb: 3, fontWeight: 'bold', color: '#333' }}>
          Portfolio Performance
        </Typography>
        <Divider sx={{ mb: 3, borderColor: 'grey.300' }} />

        <Grid container spacing={2} display="flex" flexWrap="wrap">
          {performanceData.map((data, index) => (
            <Grid
              key={index}

              sx={{
                flex: {
                  xs: 1, // mobile
                  md: 3  // desktop
                },
                minWidth: {
                  xs: '100%',
                  md: 0 // ให้มันยืดหยุ่นเมื่ออยู่ใน flex container
                }
              }}
            >
              <PerformanceCard {...data} />
            </Grid>
          ))}
        </Grid>


        <Divider sx={{ my: 3, borderColor: 'grey.300' }} />

        {/* View Report Button */}
        <Box textAlign="center" mt={4}>
          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: 4,
              px: 4,
              py: 1.5,
              textTransform: 'none',
              fontWeight: 'bold',
              boxShadow: 2,
              '&:hover': {
                boxShadow: 4,
              },
            }}
          >
            View Complete Report
          </Button>
        </Box>
      </Box>
    </>
  );
}


