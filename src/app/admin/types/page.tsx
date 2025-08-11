'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import StoreTypeList from './component/table/StoreTypeList';
import StoreTypeForm from './component/form/StoreTypeForm';
import { StoreType } from './type/type';
import { useList, useInsert, useUpdate, useDelete } from '@/hooks/useCrud';
import { useToggle } from '@/hooks/useToggle'; // หรือปรับ path ตามจริง
import { useConfirmDialog } from '@/hooks/useConfirmDialog';
import { useFetchImageUrls } from '@/hooks/useFetchImageUrls';

const StoreTypePage = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [refresh, setRefresh, setIsOpen] = useToggle();
  const { remove } = useDelete('/api/admin/storetype/delete');
  const { imageUrls: logoUrls, fetchImageUrls } = useFetchImageUrls();



  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingStoreType, setEditingStoreType] = useState<StoreType | null>(null);
  // const [logoUrls, setLogoUrls] = useState<{ [key: number]: string }>({});
  const {
    confirmDialogOpen,
    confirmDialogData,
    openConfirmDialog,
    closeConfirmDialog,
  } = useConfirmDialog();



  const handleDelete = async (id: number) => {
    openConfirmDialog(
      'ยืนยันการลบประเภทร้าน',
      'คุณแน่ใจหรือไม่ว่าต้องการลบประเภทร้านนี้?',
      'ลบ',
      'error',
      async () => {
        try {
          await remove(id); // ✅ ใช้ useDelete hook แทน fetch
          refetch(); // รีเฟรชรายการ
        } catch (error) {
          console.error(error);
          alert('ไม่สามารถลบข้อมูลได้');
        } finally {
          closeConfirmDialog();
        }
      }
    );
  };

  // ✅ ใช้ reusable hooks
  const {
    data: storeTypes,
    setData: setStoreTypes,
    loading,
    refetch,
  } = useList<StoreType>('/api/admin/storetype/list');


  const { insert } = useInsert<StoreType>('/api/admin/storetype/insert');
  const { update } = useUpdate<StoreType>('/api/admin/storetype/update');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setLogoFile(e.target.files[0]);
    }
  };


  useEffect(() => {
    if (storeTypes.length > 0) {
      // map ให้มี field `image` สำหรับ hook
      const itemsWithImage = storeTypes.map((item) => ({
        id: item.id,
        image: item.logo,
      }));
      fetchImageUrls(itemsWithImage, '/api/admin/storetype/img');
    }
  }, [storeTypes]);


  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append('storeTypeName', data.storeTypeName);
    if (logoFile) formData.append('logo', logoFile);

    try {
      if (editingStoreType) {
        const updated = await update(editingStoreType.id, formData);
        alert('อัปเดตประเภทร้านค้าสำเร็จ!');
        refetch()
        setStoreTypes((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
      } else {
        if (!logoFile) {
          alert('กรุณาเลือกรูปภาพ');
          return;
        }
        const newItem = await insert(formData);
        alert('เพิ่มประเภทของร้านค้าเรียบร้อยแล้ว!');
        refetch()
        setStoreTypes((prev) => [...prev, newItem]);
      }

      reset();
      setLogoFile(null);
      setShowForm(false);
      setEditingStoreType(null);
    } catch (error: any) {
      console.error('เกิดข้อผิดพลาดในการบันทึก:', error);
      alert(error.message || 'ไม่สามารถบันทึกข้อมูลได้');
    }
  };

  const handleEditClick = (storeType: StoreType) => {
    setShowForm(true);
    setEditingStoreType(storeType);
    reset({ storeTypeName: storeType.storeTypeName });
  };

  return (
    <Box sx={{ mt: 2, mb: 3, width: '100%' }}>
      <Box display="flex" gap={2} mt={3}>
        <Button
          variant="contained"
          color="secondary"
          sx={{ height: 35, borderRadius: 0.5, opacity: !showForm ? 1 : 0.5 }}
          onClick={() => {
            setShowForm(false);
            reset();
            setEditingStoreType(null);
          }}
        >
          แสดงข้อมูล
        </Button>
        <Button
          variant="contained"
          color="secondary"
          sx={{ height: 35, borderRadius: 0.5, opacity: showForm ? 1 : 0.5 }}
          onClick={() => {
            setShowForm(true);
            setEditingStoreType(null);
            reset();
          }}
        >
          เพิ่มข้อมูล
        </Button>
      </Box>

      {!showForm && (
        <StoreTypeList
          data={storeTypes}
          colname={['ลำดับ', 'ชื่อประเภท', 'โลโก้']}
          onEditClick={handleEditClick}
          logoUrls={logoUrls}
          onDeleteClick={handleDelete}
          confirmDialogOpen={confirmDialogOpen}
          confirmDialogData={confirmDialogData}
          closeConfirmDialog={closeConfirmDialog}
        />
      )}


      {showForm && (
        <StoreTypeForm
          control={control}
          errors={errors}
          handleFileChange={handleFileChange}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          logoFile={logoFile}
          editing={!!editingStoreType}
        />
      )}
    </Box>
  );
};

export default StoreTypePage;
