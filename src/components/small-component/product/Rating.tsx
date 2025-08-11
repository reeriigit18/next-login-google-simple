'use client'
import React from "react";
import {

    Box,
    Typography,

} from "@mui/material";
import {
    Star,
} from "lucide-react";

// Rating component using MUI styling
const Rating = ({ value, size = 16 }: { value: number, size?: number }) => {
    const fullStars = Math.floor(value);
    const hasHalfStar = value % 1 >= 0.5;

    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {[...Array(5)].map((_, index) => {
                if (index < fullStars) {
                    return <Star key={index} size={size} fill="#FFB800" color="#FFB800" />;
                } else if (index === fullStars && hasHalfStar) {
                    return (
                        <Box key={index} sx={{ position: 'relative' }}>
                            <Star size={size} fill="none" color="#C4C4C4" />
                            <Box sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '50%',
                                overflow: 'hidden'
                            }}>
                                <Star size={size} fill="#FFB800" color="#FFB800" />
                            </Box>
                        </Box>
                    );
                } else {
                    return <Star key={index} size={size} fill="none" color="#C4C4C4" />;
                }
            })}
            <Typography variant="caption" sx={{ ml: 0.5, color: 'text.secondary' }}>
                {value.toFixed(1)}
            </Typography>
        </Box>
    );
};

export default Rating;