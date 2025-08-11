"use client";
import {
  Box,
  Typography,
  Divider,
  IconButton,
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useState } from "react";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import TimelineIcon from "@mui/icons-material/Timeline";

export default function SliderCard({ title = "Technical" }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      icon: <SupportAgentIcon color="info" />,
      title: "Technical Support",
      subtitle: "NEW ACCOUNTS SINCE 2018",
      percentage: "78%",
      amount: "$1896",
    },
    {
      icon: <TimelineIcon color="secondary" />,
      title: "Timeline Example",
      subtitle: "Latest Events",
      percentage: "56%",
      amount: "$1245",
    },
    {
      icon: <SupportAgentIcon color="info" />,
      title: "Another Grid Example",
      subtitle: "Another Example for the Slider",
      percentage: "65%",
      amount: "$1450",
    },
  ];

  const handleLeftClick = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleRightClick = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  return (
    <Box
      sx={{
        boxShadow: 3,
        backgroundColor: "white",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        // border: "1px solid #000",
        minHeight: 300,
        p:2
      }}
    >
      <Typography sx={{ p: 2, mb: 1, fontWeight: "bold", color: "#333" }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 2, borderColor: "grey.300" }} />

      <Box
        sx={{
          display: "flex",
          transition: "transform 0.5s ease",
          transform: `translateX(-${currentSlide * 100}%)`,
          width: `${slides.length * 34}%`,
          
        }}

      >
        {slides.map((slide, index) => (
          <Box
            key={index}
            sx={{
              flex: "0 0 100%",
              px: 2,
            }}
          >
            <Box sx={{ p: 1 }}>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                {slide.icon}
                <Typography variant="h6">{slide.title}</Typography>
              </Box>
              <Typography variant="body2" mb={1}>
                {slide.subtitle}
              </Typography>
              <Typography variant="h4" color="success.main">
                {slide.percentage}
              </Typography>
              <Typography color="success.main">+14</Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" mb={1}>
                Total Orders
              </Typography>
              <Box bgcolor="grey.200" height={8} borderRadius={4}>
                <Box
                  bgcolor="primary.main"
                  height={8}
                  width="80%"
                  borderRadius={4}
                />
              </Box>
              <Typography variant="h6" mt={2} color="primary.main">
                {slide.amount}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          zIndex: 10,
        }}
      >
        <IconButton onClick={handleLeftClick} disabled={currentSlide === 0}>
          <ChevronLeft />
        </IconButton>
        <IconButton
          onClick={handleRightClick}
          disabled={currentSlide === slides.length - 1}
        >
          <ChevronRight />
        </IconButton>
      </Box>
    </Box>
  );
}
