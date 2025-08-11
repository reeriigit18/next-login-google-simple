// GenericTable.tsx

import React from 'react';
import { Box, Paper, Table, TableHead, TableRow, TableCell, TableBody, Avatar, Button, Pagination, CircularProgress, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent, Typography } from '@mui/material';

interface GenericTableProps<T> {
  data: T[]; // Data array
  colname: string[]; // Column names
  renderRow: (row: T, index: number) => React.ReactNode; // Row render function
  rowsPerPageOptions?: number[]; // Optional rows per page options
  loading: boolean;
  page: number;
  rowsPerPage: number;
  onPageChange: (newPage: number) => void;
  onRowsPerPageChange: (newRowsPerPage: number) => void;
}

const GenericTable = <T,>({
  data,
  colname,
  renderRow,
  rowsPerPageOptions = [5, 10, 20],
  loading,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: GenericTableProps<T>) => {
  const paginatedData = data.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage + 1;
  const endIndex = Math.min(page * rowsPerPage, data.length);

  return (
    <Box sx={{ mt: 2 }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 0.5 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box display="flex" justifyContent="flex-end" mb={2}>
              <FormControl variant="outlined" sx={{ minWidth: 100, height: 35 }}>
                <InputLabel>แถวต่อหน้า</InputLabel>
                <Select
                  value={`${rowsPerPage}`}
                  onChange={(e: SelectChangeEvent) => onRowsPerPageChange(Number(e.target.value))}
                  label="แถวต่อหน้า"
                  sx={{ height: 35 }}
                >
                  {rowsPerPageOptions.map(option => (
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            <Table>
              <TableHead>
                <TableRow>
                  {colname.map((col, index) => (
                    <TableCell key={index}>{col}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData.map((row, index) => renderRow(row, index))}
              </TableBody>
            </Table>

            <Box display="flex" justifyContent="space-between" sx={{ mt: 5 }}>
              <Typography variant="body2">
                Showing {startIndex} to {endIndex} of {data.length} entries
              </Typography>
              <Pagination
                count={Math.ceil(data.length / rowsPerPage)}
                page={page}
                onChange={(event, newPage) => onPageChange(newPage)}
                color="primary"
                siblingCount={1}
              />
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
};

export default GenericTable;
