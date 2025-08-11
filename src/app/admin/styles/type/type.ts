export interface StoreStyleFormProps {
  control: any;
  errors: any;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: any;
  onSubmit: any;
  logoFile: File | null;
}

export interface StoreStyle {
  id: number;
  storeStyleName: string;
  logo: string;
}

export interface StoreTypeListProps {
  data: StoreStyle[]; // Array of StoreType objects
  colname: string[]; // Array of column names
}
