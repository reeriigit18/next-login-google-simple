// src/components/TextFieldWithIcon.tsx
import React from 'react';
import { TextField, IconButton } from '@mui/material';
import { Lock, User, Mail, Eye, EyeOff } from 'lucide-react';

interface TextFieldWithIconProps {
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
  showPassword?: boolean;
  onToggleShowPassword?: () => void;
}

const TextFieldWithIcon: React.FC<TextFieldWithIconProps> = ({
  label,
  type,
  value,
  onChange,
  disabled,
  showPassword = false,
  onToggleShowPassword,
}) => {
  const getIcon = (label: string) => {
    switch (label) {
      case 'Name':
        return <User style={{ marginRight: 8 }} size={20} color="#888" />;
      case 'Email':
        return <Mail style={{ marginRight: 8 }} size={20} color="#888" />;
      case 'Password':
        return <Lock style={{ marginRight: 8 }} size={20} color="#888" />;
      default:
        return null;
    }
  };

  return (
    <TextField
      label={label}
      type={showPassword ? 'text' : type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required
      fullWidth
      placeholder="••••••••"
      InputProps={{
        startAdornment: getIcon(label),
        endAdornment:
          label === 'Password' || label === 'Confirm Password' ? (
            <IconButton onClick={onToggleShowPassword} edge="end" size="small">
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </IconButton>
          ) : null,
      }}
    />
  );
};

export default TextFieldWithIcon;
