'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/types';
import { Container, Paper, Typography, Box, Button, Grid, CardMedia } from '@mui/material';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <Container sx={{ mt: 4 }}>Loading...</Container>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Button variant="text" onClick={() => router.back()} sx={{ mb: 2 }}>← Back to Products</Button>
      <Paper sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <CardMedia component="img" height="300" image={product.thumbnail} alt={product.title} sx={{ borderRadius: 2 }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" gutterBottom>{product.title}</Typography>
            <Typography variant="h5" color="primary" gutterBottom>${product.price}</Typography>
            <Typography variant="body1" paragraph>{product.description}</Typography>
            <Typography variant="subtitle2"><strong>Category:</strong> {product.category}</Typography>
            <Typography variant="subtitle2"><strong>Brand:</strong> {product.brand}</Typography>
            <Typography variant="subtitle2"><strong>Rating:</strong> {product.rating} ★</Typography>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}