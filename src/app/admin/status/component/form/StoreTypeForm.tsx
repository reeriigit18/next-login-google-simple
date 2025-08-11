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
import { StoreStatusFormProps } from '../../type/type';


const StoreTypeForm: React.FC<StoreStatusFormProps> = ({
  control,
  errors,
  handleFileChange,
  handleSubmit,
  onSubmit,
  logoFile,
}) => {
  return (
    <Paper sx={{ mt: 2, p: 4, borderRadius: 0.5 }}>
      <Typography component={'b'} gutterBottom>
      สไตล์ของร้านค้า
      </Typography>
      <Box sx={{ height: 10 }} />

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <FormInputField
          name="storeTypeName"
          label="ชื่อสไตล์ของร้าน"
          control={control}
          error={errors.storeTypeName}
          requiredMessage="กรุณากรอกชื่อสไตล์ของร้าน"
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
          บันทึก
        </Button>
      </Box>
    </Paper>
  );
};

export default StoreTypeForm;
