
export interface User {
  id: string;
  fullName: string;
  email: string;
  gender: 'male' | 'female' | 'other';
  mobile: string;
  address: string;
  city: string;
  password: string; // stored hashed via btoa (simple, not production)
  avatar?: string;  // key of predefined avatar
  createdAt: string;
}

export interface AuthState {
  currentUser: Omit<User, 'password'> | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// ─── Gallery ─────────────────────────────────────────────────────────────────
export interface PicsumImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export type FilterOption = 'all' | 'a-m' | 'n-z';

export interface GalleryState {
  images: PicsumImage[];
  favorites: string[]; // image ids
  isLoading: boolean;
  isRefreshing: boolean;
  isFetchingMore: boolean;
  error: string | null;
  searchQuery: string;
  filter: FilterOption;
  currentPage: number;
  hasMore: boolean;
}

// ─── Navigation ──────────────────────────────────────────────────────────────
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  ImageDetails: { image: PicsumImage };
};
