// hooks/useFetchImageUrls.ts

import { useState } from 'react';

interface ItemWithIdAndImage {
  id: number;
  image: string; // generic name, e.g. 'logo', 'avatar', etc.
}

export const useFetchImageUrls = () => {
  const [imageUrls, setImageUrls] = useState<{ [key: number]: string }>({});

  const fetchImageUrls = async (
    list: ItemWithIdAndImage[],
    apiPathPrefix: string // e.g. '/api/admin/storetype/img'
  ) => {
    const newImageUrls: { [key: number]: string } = {};

    await Promise.all(
      list.map(async (item) => {
        try {
          const res = await fetch(`${apiPathPrefix}/${item.image}`);
          if (res.ok) {
            const blob = await res.blob();
            newImageUrls[item.id] = URL.createObjectURL(blob);
          } else {
            console.error(`ไม่สามารถโหลดรูปของ item id ${item.id}`);
          }
        } catch (error) {
          console.error('เกิดข้อผิดพลาดในการโหลดรูป:', error);
        }
      })
    );

    setImageUrls(newImageUrls);
  };

  return { imageUrls, fetchImageUrls };
};
