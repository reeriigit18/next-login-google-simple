import React from 'react';
import { Box, Avatar, Button, TableRow, TableCell } from '@mui/material';
import GenericTable from '@/components/generict/GenericTable';
import ConfirmDialog from '@/components/generict/ConfirmDialog';
import { StoreType, StoreTypeListProps } from '../../type/type';

const StoreTypeList = ({
  data,
  colname,
  onEditClick,
  logoUrls,
  onDeleteClick,
  confirmDialogOpen,
  confirmDialogData,
  closeConfirmDialog
}: StoreTypeListProps & {
  onEditClick: (storeType: StoreType) => void;
  logoUrls: { [key: number]: string };
  onDeleteClick: (id: number) => void;
  confirmDialogOpen: boolean;
  confirmDialogData: any;
  closeConfirmDialog: () => void;
}) => {
  const [page, setPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);

  const renderRow = (type: StoreType, index: number) => (
    <TableRow
      key={type.id}
      sx={{
        backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white',
        height: 35,
        borderBottom: '1px solid #ddd',
      }}
    >
      <TableCell>{(page - 1) * rowsPerPage + index + 1}</TableCell>
      <TableCell>{type.storeTypeName}</TableCell>
      <TableCell>
        <Avatar
          src={logoUrls[type.id]}
          alt={type.storeTypeName}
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
            onClick={() => onEditClick(type)}
          >
            แก้ไข
          </Button>
          <Button
            sx={{ ml: 2, width: 40, height: 30, borderRadius: 0.5 }}
            variant="outlined"
            color="warning"
            onClick={() => onDeleteClick(type.id)}
          >
            ลบ
          </Button>
        </Box>
      </TableCell>
    </TableRow>
  );

  return (
    <>
      <ConfirmDialog
        open={confirmDialogOpen}
        onClose={closeConfirmDialog}
        onConfirm={confirmDialogData.onConfirm}
        title={confirmDialogData.title}
        message={confirmDialogData.message}
        confirmText={confirmDialogData.confirmText}
        confirmColor={confirmDialogData.confirmColor}
      />
      <GenericTable
        data={data}
        colname={colname}
        renderRow={renderRow}
        loading={false}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(newPage) => setPage(newPage)}
        onRowsPerPageChange={(newRowsPerPage) => setRowsPerPage(newRowsPerPage)}
      />
    </>
  );
};

export default StoreTypeList;
