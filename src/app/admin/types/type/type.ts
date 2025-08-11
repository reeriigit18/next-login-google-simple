export interface StoreTypeFormProps {
  control: any;
  errors: any;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: any;
  onSubmit: any;
  logoFile: File | null;
}

export interface StoreType {
  id: number;
  storeTypeName: string;
  logo: string;
}

export interface StoreTypeListProps {
  data: StoreType[]; // Array of StoreType objects
  colname: string[]; // Array of column names
}
