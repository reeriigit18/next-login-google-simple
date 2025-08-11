// StoreTypeList.tsx

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Avatar, Button, TableRow, TableCell } from '@mui/material';
import GenericTable from '@/components/generict/GenericTable';

import { StoreStatus ,StoreStatusListProps} from '../../type/type';

const StoreTypeList = ({ data, colname }: StoreStatusListProps) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const router = useRouter();

  useEffect(() => {
    if (data.length > 0) {
      setLoading(false);
    }
  }, [data]);

  const handleEdit = (id: number) => {
    router.push(`/storetype/edit/${id}`);
  };

  const handleDelete = (id: number) => {
    // Perform delete action, e.g., API call here
    console.log(`Delete store type with ID: ${id}`);
  };

  const renderRow = (type: StoreStatus, index: number) => (
    <TableRow
      key={type.id}
      sx={{
        backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white',
        height: 35,
        borderBottom: '1px solid #ddd',
      }}
    >
      <TableCell>{(page - 1) * rowsPerPage + index + 1}</TableCell>
      <TableCell>{type.storeStatusName}</TableCell>
      <TableCell>
        <Avatar
          src={`/upload/storetype/${type.logo}`}
          alt={type.storeStatusName}
          sx={{ width: 40, height: 40 }}
          variant="rounded"
        />
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            sx={{ width: 40, height: 30, borderRadius: 0.5 }}
            variant="outlined"
            color="primary"
            onClick={() => handleEdit(type.id)}
          >
            แก้ไข
          </Button>
          <Button
            sx={{ ml: 2, width: 40, height: 30, borderRadius: 0.5 }}
            variant="outlined"
            color="warning"
            onClick={() => handleDelete(type.id)}
          >
            ลบ
          </Button>
        </Box>
      </TableCell>
    </TableRow>
  );

  return (
    <GenericTable
      data={data}
      colname={colname}
      renderRow={renderRow}
      loading={loading}
      page={page}
      rowsPerPage={rowsPerPage}
      onPageChange={(newPage) => setPage(newPage)}
      onRowsPerPageChange={(newRowsPerPage) => setRowsPerPage(newRowsPerPage)}
    />
  );
};

export default StoreTypeList;
