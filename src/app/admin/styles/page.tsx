'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  LinearProgress,
  Typography,
} from '@mui/material';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import StoreTypeList from './component/table/StoreTypeList';
import StoreTypeForm from './component/form/StoreTypeForm';
import { useSession } from 'next-auth/react';

import { StoreStyle } from './type/type';

interface Session {
  user: {
    id: string;
    email: string;
    name: string;
    image?: string | null;
  };
  accessToken?: string;
}
const StoreTypePage = () => {
  const { data: session, status } = useSession();
  const { control, handleSubmit, formState: { errors } } = useForm();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [storeTypes, setStoreTypes] = useState<StoreStyle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const token = "session?.accessToken";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setLogoFile(e.target.files[0]);
    }
  };

  const onSubmit = async (data: any) => {
    if (!logoFile) {
      alert('กรุณาเลือกรูปภาพ');
      return;
    }

    const formData = new FormData();
    formData.append('storeTypeName', data.storeTypeName);
    formData.append('logo', logoFile);

    try {
     const response = await axios.post('/api/admin/storestyle/insert', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`, // ใส่ token ใน header
        },
      });

      alert('เพิ่มประเภทของร้านค้าเรียบร้อยแล้ว!');
      setLogoFile(null);
      setShowForm(false); // Hide form after success
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการบันทึก:', error);
      alert('ไม่สามารถบันทึกข้อมูลได้');
    }
  };

  useEffect(() => {
    const fetchStoreTypes = async () => {
      try {
        const response = await axios.get('/api/admin/storestyle/list', {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`, // ใส่ token ใน header
          },
        });
        setStoreTypes(response.data || []); // Safely access response data
        console.log('data store type',response.data)
      } catch (error) {
        console.error('ไม่สามารถโหลดข้อมูลได้:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStoreTypes();
  }, []);



  return (
    <Box sx={{ mt: 2, mb: 3, width: '100%' }}>
      <Box display="flex" gap={2} mt={3}>
        <Button
          variant="contained"
          color="secondary"
          sx={{
            height: 35,
            borderRadius: 0.5,
            opacity: !showForm ? 1 : 0.5,
          }}
          onClick={() => setShowForm(false)}
        >
          แสดงข้อมูล
        </Button>
        <Button
          variant="contained"
          color="secondary"
          sx={{
            height: 35,
            borderRadius: 0.5,
            opacity: showForm ? 1 : 0.5,
          }}
          onClick={() => setShowForm(true)}
        >
          เพิ่มข้อมูล
        </Button>
      </Box>

      {!showForm && <StoreTypeList data={storeTypes} colname={['ลำดับ', 'ชื่อสไตล์', 'โลโก้',]} />
    }
      
      {showForm && (
        <StoreTypeForm
          control={control}
          errors={errors}
          handleFileChange={handleFileChange}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          logoFile={logoFile}
        />
      )}
    </Box>
  );
};

export default StoreTypePage;
