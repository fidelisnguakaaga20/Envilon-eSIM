// src/store/userSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface AvatarOption {
  id: string;
  src: string;
}

export interface UserProfile {
  id: string | null;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  gender: 'Male' | 'Female';
  timezone: string;
  language: string;
  currency: string;
  avatar: string;
}

/* -------------------------------
   Static Data
-------------------------------- */
// Timezones
export const timezones = [
  { value: 'America/New_York', label: 'Eastern Time (UTC-5)' },
  { value: 'America/Chicago', label: 'Central Time (UTC-6)' },
  { value: 'America/Denver', label: 'Mountain Time (UTC-7)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (UTC-8)' },
  { value: 'Europe/London', label: 'Greenwich Mean Time (UTC+0)' },
  { value: 'Europe/Berlin', label: 'Central European Time (UTC+1)' },
  { value: 'Europe/Moscow', label: 'Moscow Time (UTC+3)' },
  { value: 'Asia/Dubai', label: 'Gulf Standard Time (UTC+4)' },
  { value: 'Asia/Kolkata', label: 'India Standard Time (UTC+5:30)' },
  { value: 'Asia/Shanghai', label: 'China Standard Time (UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time (UTC+9)' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (UTC+10)' },
  { value: 'Pacific/Auckland', label: 'New Zealand Time (UTC+12)' }
];

// Languages
export const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'de', label: 'Deutsch' },
  { value: 'it', label: 'Italiano' },
  { value: 'pt', label: 'Português' },
  { value: 'ru', label: 'Русский' },
  { value: 'zh', label: '中文' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'ar', label: 'العربية' },
  { value: 'hi', label: 'हिन्दी' }
];

// Currencies
export const currencies = [
  { value: 'USD', label: 'US Dollar ($)' },
  { value: 'EUR', label: 'Euro (€)' },
  { value: 'GBP', label: 'British Pound (£)' },
  { value: 'JPY', label: 'Japanese Yen (¥)' },
  { value: 'CAD', label: 'Canadian Dollar (C$)' },
  { value: 'AUD', label: 'Australian Dollar (A$)' },
  { value: 'CHF', label: 'Swiss Franc (CHF)' },
  { value: 'CNY', label: 'Chinese Yuan (¥)' },
  { value: 'INR', label: 'Indian Rupee (₹)' },
  { value: 'KRW', label: 'South Korean Won (₩)' },
  { value: 'BRL', label: 'Brazilian Real (R$)' },
  { value: 'MXN', label: 'Mexican Peso ($)' }
];

// Avatar options
export const avatarOptions: AvatarOption[] = [
  { id: 'avatar1', src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
  { id: 'avatar2', src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
  { id: 'avatar3', src: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face' },
  { id: 'avatar4', src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
  { id: 'avatar5', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
  { id: 'avatar6', src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face' }
];

/* -------------------------------
   Default User
-------------------------------- */
export const defaultUser: UserProfile = {
  id: null,
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phoneNumber: '+1 (555) 123-4567',
  gender: 'Male',
  timezone: 'America/New_York',
  language: 'en',
  currency: 'USD',
  avatar: avatarOptions[0].src
};

/* -------------------------------
   Redux Slice
-------------------------------- */
// Async thunk to fetch user by ID
export const fetchUserById = createAsyncThunk(
  'user/fetchById',
  async (userId: string) => {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return (await response.json()) as UserProfile;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: defaultUser,
  reducers: {
    setUser: (state, action: PayloadAction<UserProfile>) => {
      return { ...state, ...action.payload };
    },
    clearUser: () => {
      return defaultUser;
    },
    updateAvatar: (state, action: PayloadAction<string>) => {
      state.avatar = action.payload;
    },
    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      return { ...state, ...action.payload };
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUserById.fulfilled, (state, action) => {
      return { ...state, ...action.payload };
    });
  }
});

export const { setUser, clearUser, updateAvatar, updateProfile } = userSlice.actions;
export default userSlice.reducer;