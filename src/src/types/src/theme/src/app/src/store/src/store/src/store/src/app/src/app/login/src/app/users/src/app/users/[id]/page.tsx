'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { User } from '@/types';
import { Container, Paper, Typography, Box, Button, Grid } from '@mui/material';

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <Container sx={{ mt: 4 }}>Loading...</Container>;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Button variant="text" onClick={() => router.back()} sx={{ mb: 2 }}>← Back to Users</Button>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>{user.firstName} {user.lastName}</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}><Typography><strong>Email:</strong> {user.email}</Typography></Grid>
          <Grid item xs={12} sm={6}><Typography><strong>Phone:</strong> {user.phone}</Typography></Grid>
          <Grid item xs={12} sm={6}><Typography><strong>Age:</strong> {user.age}</Typography></Grid>
          <Grid item xs={12} sm={6}><Typography><strong>Gender:</strong> {user.gender}</Typography></Grid>
          <Grid item xs={12}><Typography><strong>Address:</strong> {user.address.address}, {user.address.city}</Typography></Grid>
          <Grid item xs={12}><Typography><strong>Company:</strong> {user.company.name} ({user.company.title})</Typography></Grid>
        </Grid>
      </Paper>
    </Container>
  );
}