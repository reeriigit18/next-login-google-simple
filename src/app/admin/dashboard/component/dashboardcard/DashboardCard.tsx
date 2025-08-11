// components/DashboardCard.tsx
import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { Chart } from "react-google-charts";  // Example for graphing

interface DashboardCardProps {
  title: string;
  amount: string;
  graphData: any[];
  color: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, amount, graphData, color }) => {
  return (
    <Card sx={{ borderRadius: '3px', borderBottom: `4px solid ${color}` }} >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <Typography variant="h5" color="textSecondary" gutterBottom>
          {amount}
        </Typography>
        <Chart
          chartType="LineChart"
          width="100%"
          height="200px"
          loader={<div>Loading Chart...</div>}
          data={graphData}
          options={{
            colors: [`${color}`],  // Dynamic color for the line
            hAxis: {
              title: 'Date',
              titleTextStyle: { color: '#333' },
            },
            vAxis: {
              title: 'Sales',
              titleTextStyle: { color: '#333' },
            },
            curveType: 'function', // Optional: For smooth lines
          }}
        />
      </CardContent>
    </Card>
  );
};

export default DashboardCard;
