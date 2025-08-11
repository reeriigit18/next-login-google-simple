"use client";
import React, { useState } from "react";
import { Box, Button, Grid } from "@mui/material";
import Performance from './component/performance/Performance';
import SliderCard from "./component/Technical/SliderCard";
import DashboardCard from './component/dashboardcard/DashboardCard';  // Import DashboardCard component
import { cardDataVariation1, cardDataVariation2 } from './component/dashboardcard/cardData';  // Import both variations of cardData

const DashboardPage: React.FC = () => {
  // State to track the selected variation
  const [selectedVariation, setSelectedVariation] = useState('variation1');

  // Handle button clicks to switch between variations
  const handleVariationChange = (variation: string) => {
    setSelectedVariation(variation);
  };

  // Select the data based on the current variation
  const cardData = selectedVariation === 'variation1' ? cardDataVariation1 : cardDataVariation2;

  return (
    <>
      <Box height={20} />
      
      {/* Buttons to toggle between variations */}
      <Button
      
        onClick={() => handleVariationChange('variation1')}
        variant="contained"
        sx={{
          fontSize:'12px',
          backgroundColor: selectedVariation === 'variation1' ? '#3f6ad8' : 'white',
          color: selectedVariation === 'variation1' ? 'white' : '#3f6ad8',
          '&:hover': {
            backgroundColor: selectedVariation === 'variation1' ? '#1976d2' : '#e0e0e0',
          },
          marginRight: 2
        }}
      >
        Variation 1
      </Button>
      <Button
        onClick={() => handleVariationChange('variation2')}
        variant="contained"
        sx={{
          fontSize:'12px',
          backgroundColor: selectedVariation === 'variation2' ? '#3f6ad8' : 'white',
          color: selectedVariation === 'variation2' ? 'white' : '#3f6ad8',
          '&:hover': {
            backgroundColor: selectedVariation === 'variation2' ? '#1976d2' : '#e0e0e0',
          },
        }}
      >
        Variation 2
      </Button>
      

      <Performance />
      <Box height={20} />

      {/* Responsive Flex Box */}
      <Box
        width="100%"
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        gap={2}
        justifyContent="center"
        alignItems="stretch"
        flexWrap="wrap"
      >
        <Box flex={1} minWidth={300}>
          <SliderCard />
        </Box>
        <Box flex={1} minWidth={300}>
          <SliderCard />
        </Box>
      </Box>

      {/* 4 Cards with Graphs */}
      <Grid display="flex" container spacing={2} justifyContent="center" marginTop={4}>
        {cardData.map((data, index) => (
          <Grid flex={4} minWidth={300} key={index}>
            <DashboardCard
              title={data.title}
              amount={data.amount}
              graphData={data.graphData}
              color={data.color}
            />
          </Grid>
        ))}
      </Grid>
      <Box height={20} />
    </>
  );
};

export default DashboardPage;
