import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { GalleryState, FilterOption, PicsumImage } from '../../types';
import { fetchImages } from '../../services/api';
import { getFavorites, saveFavorites } from '../../services/storage';
import { PAGE_SIZE } from '../../utils/constants';

export const loadImages = createAsyncThunk(
  'gallery/loadImages',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchImages(1, 100);
      return data;
    } catch {
      return rejectWithValue('Failed to load images. Please check your connection.');
    }
  },
);

export const refreshImages = createAsyncThunk(
  'gallery/refreshImages',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchImages(1, 100);
      return data;
    } catch {
      return rejectWithValue('Failed to refresh images.');
    }
  },
);

export const loadFavorites = createAsyncThunk(
  'gallery/loadFavorites',
  async (userId: string) => {
    return getFavorites(userId);
  },
);

export const toggleFavorite = createAsyncThunk(
  'gallery/toggleFavorite',
  async (
    { imageId, userId }: { imageId: string; userId: string },
    { getState },
  ) => {
    const state = getState() as { gallery: GalleryState };
    const favs = state.gallery.favorites;
    const updated = favs.includes(imageId)
      ? favs.filter(id => id !== imageId)
      : [...favs, imageId];
    await saveFavorites(userId, updated);
    return updated;
  },
);

const initialState: GalleryState = {
  images: [],
  favorites: [],
  isLoading: false,
  isRefreshing: false,
  isFetchingMore: false,
  error: null,
  searchQuery: '',
  filter: 'all',
  currentPage: 1,
  hasMore: true,
};

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setFilter(state, action: PayloadAction<FilterOption>) {
      state.filter = action.payload;
      state.currentPage = 1;
    },
    loadMoreImages(state) {
      if (!state.isFetchingMore && state.hasMore) {
        state.currentPage += 1;
      }
    },
    clearError(state) {
      state.error = null;
    },
    clearFavorites(state) {
      state.favorites = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadImages.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadImages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.images = action.payload;
        state.currentPage = 1;
        state.hasMore = action.payload.length >= PAGE_SIZE;
      })
      .addCase(loadImages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(refreshImages.pending, state => {
        state.isRefreshing = true;
        state.error = null;
      })
      .addCase(refreshImages.fulfilled, (state, action) => {
        state.isRefreshing = false;
        state.images = action.payload;
        state.currentPage = 1;
        state.hasMore = action.payload.length >= PAGE_SIZE;
      })
      .addCase(refreshImages.rejected, (state, action) => {
        state.isRefreshing = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.favorites = action.payload;
      });
  },
});

export const {
  setSearchQuery,
  setFilter,
  loadMoreImages,
  clearError,
  clearFavorites,
} = gallerySlice.actions;
export default gallerySlice.reducer;
