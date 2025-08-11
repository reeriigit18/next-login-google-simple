export interface StoreStatusFormProps {
  control: any;
  errors: any;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: any;
  onSubmit: any;
  logoFile: File | null;
}

export interface StoreStatus {
  id: number;
  storeStatusName: string;
  logo: string;
}

export interface StoreStatusListProps {
  data: StoreStatus[]; // Array of StoreType objects
  colname: string[]; // Array of column names
}
