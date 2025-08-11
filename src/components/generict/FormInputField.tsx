'use client';

import React from 'react';
import { Controller } from 'react-hook-form';
import { TextField, InputLabel, Grid } from '@mui/material';

interface FormInputFieldProps {
  name: string;
  control: any;
  label: string;
  widthLabel?: string;
  widthInput?: string;
  error?: any;
  requiredMessage?: string;
}

const FormInputField = ({
  name,
  control,
  label,
  error,
  requiredMessage = 'จำเป็นต้องกรอก',
  widthLabel = '20%',
  widthInput = '70%',
}: FormInputFieldProps) => {
  return (
    <Grid container spacing={2} sx={{ mb: 2 }}>
      <Grid sx={{ width: widthLabel }}>
        <InputLabel>{label}</InputLabel>
      </Grid>
      <Grid sx={{ width: widthInput }}>
        <Controller
          name={name}
          control={control}
          rules={{ required: requiredMessage }}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              error={!!error}
              sx={{
                '& .MuiInputBase-root': {
                  height: 35,
                  borderRadius: 0.5,
                },
              }}
            />
          )}
        />
      </Grid>
    </Grid>
  );
};

export default FormInputField;
