
"use client";
import { Product } from "./type/product";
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
import { useToast } from "@/hooks/use-toast";
import Rating from "./Rating";
interface ProductCardProps {
    product: Product;
  }
  
const ProductCard = ({ product }: ProductCardProps) => {
    const { toast } = useToast();
    const router = useRouter();

    const handleAddToCart = () => {
        toast({
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`
        });
    };

    const handleWishlist = () => {
        toast({
            title: "Added to wishlist",
            description: `${product.name} has been added to your wishlist.`
        });
    };

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 3,
                }
            }}
        >
            {product.discount > 0 && (
                <Chip
                    label={`-${product.discount}%`}
                    color="error"
                    size="small"
                    sx={{ position: 'absolute', top: 8, left: 8, zIndex: 1 }}
                />
            )}

            <IconButton
                onClick={handleWishlist}
                size="small"
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1,
                    bgcolor: 'rgba(255,255,255,0.8)',
                    '&:hover': { bgcolor: 'white' }
                }}
            >
                <Heart size={16} />
            </IconButton>

            <Box sx={{ position: 'relative', paddingTop: '100%' }}>
                <CardMedia
                    component="img"
                    image={product.image}
                    alt={product.name}
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </Box>

            <CardContent sx={{ flexGrow: 1, p: 2 }}>
                <Button
                    onClick={() => router.push(`/product/${product.id}`)}
                    sx={{
                        display: 'block',
                        textAlign: 'left',
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        lineHeight: 1.2,
                        mb: 1,
                        p: 0,
                        maxHeight: '2.4em',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 2,
                        color: 'text.primary',
                        '&:hover': { color: 'primary.main' },
                        justifyContent: 'flex-start'
                    }}
                >
                    {product.name}
                </Button>

                <Box sx={{ mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 0.5 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                            ${product.price.toFixed(2)}
                        </Typography>
                        {product.originalPrice > product.price && (
                            <Typography
                                variant="caption"
                                sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
                            >
                                ${product.originalPrice.toFixed(2)}
                            </Typography>
                        )}
                    </Box>
                </Box>
                <Box sx={{ mb: 0.5 }}>
                    <Rating value={product.rating} />
                </Box>

                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {product.sold.toLocaleString()} sold
                </Typography>
            </CardContent>

            <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                    variant="contained"
                    fullWidth
                    size="small"
                    startIcon={<ShoppingCart size={16} />}
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </Button>
            </CardActions>
        </Card>
    );
};

export default ProductCard;