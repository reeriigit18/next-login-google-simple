import { useState } from 'react';

export type ConfirmColor = 'primary' | 'error' | 'success' | 'warning';

interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText: string;
  confirmColor: ConfirmColor;
  onConfirm: () => void;
}

export const useConfirmDialog = () => {
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [confirmDialogData, setConfirmDialogData] = useState<ConfirmDialogData>({
    title: '',
    message: '',
    confirmText: '',
    confirmColor: 'primary',
    onConfirm: () => {},
  });

  const openConfirmDialog = (
    title: string,
    message: string,
    confirmText: string,
    confirmColor: ConfirmColor,
    onConfirm: () => void
  ) => {
    setConfirmDialogData({ title, message, confirmText, confirmColor, onConfirm });
    setConfirmDialogOpen(true);
  };

  const closeConfirmDialog = () => {
    setConfirmDialogOpen(false);
  };

  return {
    confirmDialogOpen,
    confirmDialogData,
    openConfirmDialog,
    closeConfirmDialog,
  };
};
