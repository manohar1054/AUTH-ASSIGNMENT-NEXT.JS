'use client';
import { useEffect, useState, useCallback } from 'react';
import { useUsersStore } from '@/store/useUsersStore';
import { useAuthStore } from '@/store/useAuthStore';
import { 
  Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, 
  TextField, Button, Box, Typography, Pagination, Link 
} from '@mui/material';
import { useRouter } from 'next/navigation';

export default function UsersPage() {
  const { users, total, fetchUsers, loading } = useUsersStore();
  const { logout } = useAuthStore();
  const router = useRouter();
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const limit = 10;

  const loadData = useCallback(() => {
    fetchUsers(limit, (page - 1) * limit, search);
  }, [page, search, fetchUsers]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // Reset to page 1 on search
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Users List</Typography>
        <Button variant="outlined" color="secondary" onClick={handleLogout}>Logout</Button>
      </Box>

      <Box mb={2} display="flex" gap={2}>
        <TextField 
          label="Search Users" 
          variant="outlined" 
          value={search} 
          onChange={handleSearchChange} 
          fullWidth 
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Company</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center">Loading...</TableCell></TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.firstName} {user.lastName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.company.name}</TableCell>
                  <TableCell>
                    <Link href={`/users/${user.id}`} underline="hover">View</Link>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box display="flex" justifyContent="center" mt={2}>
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