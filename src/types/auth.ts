// Types pour l'authentification

export type UserRole = 'client' | 'pro';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  companyName?: string;
  siret?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientProfile extends User {
  role: 'client';
  favorites: string[];
  addresses: Address[];
  ordersCount: number;
}

export interface ProProfile extends User {
  role: 'pro';
  companyName: string;
  siret?: string;
  bio?: string;
  products: string[];
  salesCount: number;
  revenue: number;
  isVerified: boolean;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  companyName?: string;
  siret?: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}
