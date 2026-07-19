import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '../../types';
import {
  saveUser,
  getUserByEmail,
  saveCurrentUserId,
  clearCurrentUserId,
  getCurrentUserId,
  getUserById,
} from '../../services/storage';

const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

const hashPassword = (pw: string) => btoa(pw);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (data: Omit<User, 'id' | 'createdAt'>, { rejectWithValue }) => {
    try {
      const existing = await getUserByEmail(data.email);
      if (existing) {
        return rejectWithValue('An account with this email already exists');
      }
      const user: User = {
        ...data,
        id: generateId(),
        password: hashPassword(data.password),
        createdAt: new Date().toISOString(),
      };
      await saveUser(user);
      await saveCurrentUserId(user.id);
      const { password: _pw, ...safeUser } = user;
      return safeUser;
    } catch {
      return rejectWithValue('Registration failed. Please try again.');
    }
  },
);

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const user = await getUserByEmail(credentials.email);
      if (!user) {
        return rejectWithValue('No account found with this email');
      }
      if (user.password !== hashPassword(credentials.password)) {
        return rejectWithValue('Incorrect password');
      }
      await saveCurrentUserId(user.id);
      const { password: _pw, ...safeUser } = user;
      return safeUser;
    } catch {
      return rejectWithValue('Login failed. Please try again.');
    }
  },
);

export const restoreSession = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue }) => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) return rejectWithValue('no session');
      const user = await getUserById(userId);
      if (!user) {
        await clearCurrentUserId();
        return rejectWithValue('user not found');
      }
      const { password: _pw, ...safeUser } = user;
      return safeUser;
    } catch {
      return rejectWithValue('session restore failed');
    }
  },
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (
    data: Partial<Omit<User, 'id' | 'createdAt' | 'password'>> & { id: string },
    { rejectWithValue },
  ) => {
    try {
      const user = await getUserById(data.id);
      if (!user) return rejectWithValue('User not found');
      const updated: User = { ...user, ...data };
      await saveUser(updated);
      const { password: _pw, ...safeUser } = updated;
      return safeUser;
    } catch {
      return rejectWithValue('Profile update failed');
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await clearCurrentUserId();
});

const initialState: AuthState = {
  currentUser: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(registerUser.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(loginUser.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(restoreSession.pending, state => {
        state.isLoading = true;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(restoreSession.rejected, state => {
        state.isLoading = false;
        state.isAuthenticated = false;
      });

    builder
      .addCase(updateProfile.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    builder.addCase(logoutUser.fulfilled, state => {
      state.currentUser = null;
      state.isAuthenticated = false;
    });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
