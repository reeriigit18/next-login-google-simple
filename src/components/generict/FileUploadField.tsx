'use client';

import React from 'react';
import {
  Button,
  Typography,
  InputLabel,
  Grid,
} from '@mui/material';
import { Upload } from '@mui/icons-material';

interface FileUploadFieldProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  file: File | null;
  label: string;
  widthLabel?: string;
}

const FileUploadField = ({
  onChange,
  file,
  label,
  widthLabel = '20%',
}: FileUploadFieldProps) => {
  return (
    <Grid container spacing={2} sx={{ mb: 2 }}>
      <Grid sx={{ width: widthLabel }}>
        <InputLabel>{label}</InputLabel>
      </Grid>
      <Grid>
        <Button
          sx={{ height: 30, borderRadius: 0.5 }}
          variant="outlined"
          component="label"
          startIcon={<Upload />}
          fullWidth
        >
          เลือกไฟล์
          <input type="file" accept="image/*" hidden onChange={onChange} />
        </Button>
        {file && (
          <Typography variant="body2" color="text.secondary">
            เลือกไฟล์: {file.name}
          </Typography>
        )}
      </Grid>
    </Grid>
  );
};

export default FileUploadField;
