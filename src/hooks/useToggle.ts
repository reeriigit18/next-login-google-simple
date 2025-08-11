// hooks/useToggle.ts
import { useState } from 'react';

/**
 * Custom Hook สำหรับสร้าง boolean state พร้อมฟังก์ชัน toggle
 * @param initialState ค่าเริ่มต้น true หรือ false (default: false)
 * @returns [state, toggleFn, setFn]
 */
export const useToggle = (initialState: boolean = false): [boolean, () => void, (value: boolean) => void] => {
  const [state, setState] = useState<boolean>(initialState);

  const toggle = () => {
    setState(prev => !prev);
  };

  return [state, toggle, setState];
};
