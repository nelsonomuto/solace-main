export interface Advocate {
  id?: number;
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
  createdAt?: string;
}

export interface AdvocatesResponse {
  data: Advocate[];
  total?: number;
  page?: number;
  limit?: number;
}

export interface SearchFilters {
  query?: string;
  city?: string;
  degree?: string;
  specialties?: string[];
  minExperience?: number;
  maxExperience?: number;
}

export interface SortOption {
  field: keyof Advocate;
  direction: 'asc' | 'desc';
}
