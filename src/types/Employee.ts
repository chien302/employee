export interface Employee {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
  email: string;
  address: string;
  provinceCode?: string;
  wardCode?: string;
}

export interface EmployeeFormData {
  name: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
  email: string;
  address: string;
  provinceCode?: string;
  wardCode?: string;
}

export type SortField = "name" | "address";
export type SortOrder = "ascend" | "descend" | null;

export interface Province {
  code: string;
  name: string;
  type: string;
}

export interface Ward {
  code: string;
  name: string;
  type: string;
  province_code: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T[];
  metadata: {
    total: number;
    page: number;
    limit: number;
  };
}
