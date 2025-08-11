

"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Link from 'next/link';  // Updated Link import for Next.js
import {
    Container,
    Box,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Button,
    IconButton,
    Chip,
    useMediaQuery,
    useTheme,
    Divider
} from "@mui/material";
import {
    ShoppingCart,
    Heart,
    Star,
    ChevronRight
} from "lucide-react";
import ProductCard from "@/components/small-component/product/ProductCard";

// Mock product data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 59.99,
        originalPrice: 89.99,
        rating: 4.5,
        reviewCount: 432,
        image: "https://placehold.co/300x300/e91e63/ffffff?text=Headphones",
        discount: 33,
        sold: 1240
    },
    {
        id: 2,
        name: "Smart Watch Fitness Tracker",
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.2,
        reviewCount: 287,
        image: "https://placehold.co/300x300/9c27b0/ffffff?text=SmartWatch",
        discount: 29,
        sold: 985
    },
    {
        id: 3,
        name: "Portable Bluetooth Speaker",
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.7,
        reviewCount: 176,
        image: "https://placehold.co/300x300/2196f3/ffffff?text=Speaker",
        discount: 25,
        sold: 562
    },
    {
        id: 4,
        name: "Laptop Backpack with USB Port",
        price: 34.99,
        originalPrice: 49.99,
        rating: 4.3,
        reviewCount: 321,
        image: "https://placehold.co/300x300/4caf50/ffffff?text=Backpack",
        discount: 30,
        sold: 1560
    },
    {
        id: 5,
        name: "Wireless Gaming Mouse",
        price: 24.99,
        originalPrice: 39.99,
        rating: 4.1,
        reviewCount: 145,
        image: "https://placehold.co/300x300/ff9800/ffffff?text=Mouse",
        discount: 38,
        sold: 780
    },
    {
        id: 6,
        name: "Smart Home Security Camera",
        price: 79.99,
        originalPrice: 119.99,
        rating: 4.6,
        reviewCount: 209,
        image: "https://placehold.co/300x300/f44336/ffffff?text=Camera",
        discount: 33,
        sold: 421
    },
    {
        id: 7,
        name: "Mechanical Keyboard RGB",
        price: 69.99,
        originalPrice: 99.99,
        rating: 4.8,
        reviewCount: 312,
        image: "https://placehold.co/300x300/3f51b5/ffffff?text=Keyboard",
        discount: 30,
        sold: 1105
    },
    {
        id: 8,
        name: "USB C Fast Charger",
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.4,
        reviewCount: 178,
        image: "https://placehold.co/300x300/009688/ffffff?text=Charger",
        discount: 33,
        sold: 2341
    },
    {
        id: 9,
        name: "Wireless Earbuds",
        price: 39.99,
        originalPrice: 59.99,
        rating: 4.3,
        reviewCount: 265,
        image: "https://placehold.co/300x300/673ab7/ffffff?text=Earbuds",
        discount: 33,
        sold: 1876
    },
    {
        id: 10,
        name: "10000mAh Power Bank",
        price: 29.99,
        originalPrice: 44.99,
        rating: 4.5,
        reviewCount: 389,
        image: "https://placehold.co/300x300/795548/ffffff?text=PowerBank",
        discount: 33,
        sold: 2105
    }
];

// Mock categories
const categories = [
    { id: 1, name: "Electronics", icon: "🔌" },
    { id: 2, name: "Fashion", icon: "👕" },
    { id: 3, name: "Home & Living", icon: "🏠" },
    { id: 4, name: "Beauty", icon: "💄" },
    { id: 5, name: "Sports", icon: "⚽" },
    { id: 6, name: "Toys & Games", icon: "🎮" },
    { id: 7, name: "Health", icon: "💊" },
    { id: 8, name: "Books", icon: "📚" },
    { id: 9, name: "Automotive", icon: "🚗" },
    { id: 10, name: "Groceries", icon: "🛒" }
];

// Banner images
const banners = [
    "https://placehold.co/1200x300/ff5722/ffffff?text=Special+Offer+50%+Off",
    "https://placehold.co/1200x300/8bc34a/ffffff?text=New+Arrivals",
    "https://placehold.co/1200x300/03a9f4/ffffff?text=Free+Shipping+on+Orders+Over+$50"
];


const StorePage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', pb: 5 }}>
            {/* Banner Section */}
            {/* Banner Section */}
            <Box sx={{ mb: 3, mt: 2 }}>
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            borderRadius: 1,
                            overflow: 'hidden',
                            boxShadow: 1,
                            mb: 4,
                            mt: 2
                        }}
                    >
                        <Box
                            component="img"
                            src={banners[0]}
                            alt="Promotion Banner"
                            sx={{
                                width: '100%',
                                height: { xs: '150px', md: '300px' },
                                objectFit: 'cover'
                            }}
                        />
                    </Box>
                </Container>
            </Box>




            {/* Categories */}
            <Container maxWidth="lg" sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                        Categories
                    </Typography>
                    <Link href="/categories" style={{ textDecoration: 'none' }}>
                        <Button

                            endIcon={<ChevronRight size={16} />}
                            sx={{ textTransform: 'none' }}
                        >
                            View All
                        </Button>
                    </Link>
                </Box>

                <Grid container spacing={1.5}>
                    {categories.map((category) => (
                        <Grid key={category.id}>
                            <Link href={`/category/${category.id}`} style={{ textDecoration: 'none' }}>
                                <Button


                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        width: '100%',
                                        height: '100%',
                                        p: 1.5,
                                        bgcolor: 'background.paper',
                                        borderRadius: 1,
                                        boxShadow: 1,
                                        transition: 'transform 0.2s, box-shadow 0.2s',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            boxShadow: 3,
                                            bgcolor: 'background.paper',
                                        },
                                        color: 'text.primary',
                                        textTransform: 'none'
                                    }}
                                >
                                    <Typography variant="h5" sx={{ mb: 1 }}>
                                        {category.icon}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontSize: { xs: '0.75rem', sm: '0.875rem' },
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            width: '100%',
                                            textAlign: 'center'
                                        }}
                                    >
                                        {category.name}
                                    </Typography>
                                </Button>
                            </Link>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/*  */}
            {/* Flash Sale */}
            <Container maxWidth="lg" sx={{ mb: 4 }}>
                <Box
                    sx={{
                        p: 2,
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        boxShadow: 1
                    }}
                >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', color: 'error.main', mr: 1 }}>
                                FLASH SALE
                            </Typography>
                            <Chip
                                label="Ends in: 08:45:22"
                                size="small"
                                sx={{
                                    bgcolor: '#ffebee',
                                    color: 'error.main',
                                    fontSize: '0.75rem',
                                    fontWeight: 500
                                }}
                            />
                        </Box>
                        <Link href={`/category`} style={{ textDecoration: 'none' }} passHref>
                            <Button
                                endIcon={<ChevronRight size={16} />}
                                sx={{ textTransform: 'none' }}
                            >
                                View All
                            </Button>
                        </Link>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Grid container sx={{ mb: 2 }} spacing={1} justifyContent="flex-start">
                        {products.slice(0, 5).map((product) => (
                            <Grid key={product.id}>
                                <ProductCard product={product} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Container>
            {/*  */}
            {/* Product Recommendations */}
            <Container maxWidth="lg" sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold' }}>
                        Recommended For You
                    </Typography>
                    <Link href="/recommended">
                        <Button

                            endIcon={<ChevronRight size={16} />}
                            sx={{ textTransform: 'none' }}
                        >
                            View All
                        </Button>
                    </Link>
                </Box>

                <Grid container spacing={2}>
                    {products.map((product) => (
                        <Grid key={product.id}>
                            <ProductCard product={product} />
                        </Grid>
                    ))}
                </Grid>
            </Container>


            {/* Products Section */}
            <Container maxWidth="lg" sx={{ mt: 3 }}>
                <Grid container spacing={3}>
                    {products.map((product) => (
                        <Grid key={product.id}>
                            <ProductCard product={product} />
                        </Grid>
                    ))}
                </Grid>
            </Container>


        </Box>
    );
};

export default StorePage;
