export const STORAGE_KEYS = {
  USERS: '@app_users',
  CURRENT_USER_ID: '@app_current_user_id',
  FAVORITES: '@app_favorites',
} as const;

export const CITIES = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Surat',
  'Lucknow',
  'Kanpur',
  'Nagpur',
  'Indore',
  'Thane',
  'Bhopal',
  'Visakhapatnam',
  'Pimpri-Chinchwad',
  'Patna',
  'Vadodara',
];

export const PREDEFINED_AVATARS = [
  { key: 'av1', label: 'Avatar 1', uri: 'https://i.pravatar.cc/150?img=1' },
  { key: 'av2', label: 'Avatar 2', uri: 'https://i.pravatar.cc/150?img=2' },
  { key: 'av3', label: 'Avatar 3', uri: 'https://i.pravatar.cc/150?img=3' },
  { key: 'av4', label: 'Avatar 4', uri: 'https://i.pravatar.cc/150?img=4' },
  { key: 'av5', label: 'Avatar 5', uri: 'https://i.pravatar.cc/150?img=5' },
  { key: 'av6', label: 'Avatar 6', uri: 'https://i.pravatar.cc/150?img=6' },
];

export const PAGE_SIZE = 10;
export const API_BASE = 'https://picsum.photos/v2/list';
