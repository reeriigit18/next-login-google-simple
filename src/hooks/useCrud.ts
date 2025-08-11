import { useEffect, useState } from 'react';
import axios from 'axios';

// Type for generic object (สามารถใช้ T เป็นอะไรก็ได้)
export function useList<T>(url: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await axios.get(url);
      setData(response.data || []);
    } catch (err) {
      console.error('โหลดข้อมูลล้มเหลว:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, setData, loading, refetch: fetchData };
}

export function useInsert<T>(url: string) {
  const insert = async (formData: FormData): Promise<T> => {
    const response = await fetch(url, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Insert failed');
    }

    return response.json();
  };

  return { insert };
}

export function useUpdate<T>(url: string) {
  const update = async (id: number, formData: FormData): Promise<T> => {
    const response = await fetch(`${url}/${id}`, {
      method: 'PUT',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Update failed');
    }

    return response.json();
  };

  return { update };
}

export function useDelete(url: string) {
  const remove = async (id: number): Promise<void> => {
    const response = await fetch(`${url}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Delete failed');
    }
  };

  return { remove };
}
