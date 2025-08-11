'use client';

import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Button,
} from '@mui/material';
import FormInputField from '@/components/generict/FormInputField';
import FileUploadField from '@/components/generict/FileUploadField';
import { StoreTypeFormProps } from '../../type/type';

// เพิ่ม prop ใหม่: editing
const StoreTypeForm: React.FC<StoreTypeFormProps & { editing?: boolean }> = ({
  control,
  errors,
  handleFileChange,
  handleSubmit,
  onSubmit,
  logoFile,
  editing = false,
}) => {
  return (
    <Paper sx={{ mt: 2, p: 4, borderRadius: 0.5 }}>
      <Typography component={'b'} gutterBottom>
        {editing ? 'แก้ไขประเภทของร้านค้า' : 'เพิ่มประเภทของร้านค้า'}
      </Typography>
      <Box sx={{ height: 10 }} />

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <FormInputField
          name="storeTypeName"
          label="ชื่อประเภทของร้าน"
          control={control}
          error={errors.storeTypeName}
          requiredMessage="กรุณากรอกชื่อประเภทของร้าน"
        />

        <FileUploadField
          onChange={handleFileChange}
          file={logoFile}
          label="อัปโหลดโลโก้"
        />

        <Button
          sx={{ width: 100, fontSize: '12px', borderRadius: 0.5, height: 30 }}
          type="submit"
          variant="contained"
        >
          {editing ? 'อัปเดต' : 'บันทึก'}
        </Button>
      </Box>
    </Paper>
  );
};


export default StoreTypeForm;
