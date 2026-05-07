'use client';
import { useEffect, useState, useCallback } from 'react';
import { useProductsStore } from '@/store/useProductsStore';
import { 
  Container, Grid, Card, CardMedia, CardContent, Typography, TextField, 
  MenuItem, Box, Pagination, Button 
} from '@mui/material';
import { useRouter } from 'next/navigation';

export default function ProductsPage() {
  const { products, total, categories, fetchProducts, fetchCategories, loading } = useProductsStore();
  const router = useRouter();
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const limit = 10;

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const loadData = useCallback(() => {
    fetchProducts(limit, (page - 1) * limit, search, category);
  }, [page, search, category, fetchProducts]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Products</Typography>
      
      <Box display="flex" gap={2} mb={4} flexWrap="wrap">
        <TextField 
          label="Search" 
          variant="outlined" 
          value={search} 
          onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
          sx={{ minWidth: 200 }}
        />
        <TextField 
          select 
          label="Category" 
          variant="outlined" 
          value={category} 
          onChange={(e) => { setCategory(e.target.value); setPage(1); }} 
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">All</MenuItem>
          {categories.map((cat: string) => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </TextField>
      </Box>

      <Grid container spacing={3}>
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          products.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
                   onClick={() => router.push(`/products/${product.id}`)}>
                <CardMedia component="img" height="140" image={product.thumbnail} alt={product.title} />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="div" noWrap>{product.title}</Typography>
                  <Typography variant="body2" color="text.secondary">${product.price}</Typography>
                  <Typography variant="caption" color="primary">{product.category}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      <Box display="flex" justifyContent="center" mt={4}>
        <Pagination 
          count={Math.ceil(total / limit)} 
          page={page} 
          onChange={(_, value) => setPage(value)} 
          color="primary" 
        />
      </Box>
    </Container>
  );
}