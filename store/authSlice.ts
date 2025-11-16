import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { tokenStorage } from '../utils/tokenStorage';

// Async thunk for logout
export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async () => {
    await tokenStorage.removeToken();
  }
);

interface AuthState {
  isAuthenticated: boolean;
  phoneNumber: string;
  user: any;
}

const initialState: AuthState = {
  isAuthenticated: false,
  phoneNumber: '',
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPhoneNumber: (state, action: PayloadAction<string>) => {
      state.phoneNumber = action.payload;
    },
    login: (state, action: PayloadAction<any>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.phoneNumber = '';
      // Token cleanup is handled by the logout thunk
    },
    updateProfile: (state, action: PayloadAction<any>) => {
      state.user = { ...state.user, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.phoneNumber = '';
    });
  },
});

export const { setPhoneNumber, login, logout, updateProfile } = authSlice.actions;
export default authSlice.reducer;