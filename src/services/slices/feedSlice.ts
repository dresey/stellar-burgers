import { getFeedsApi, getOrdersApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { TFeedState, TOrder } from '@utils-types';

type TFeedStateWithProfile = TFeedState & {
  profileOrders: TOrder[];
  isProfileLoading: boolean;
};

const initialState: TFeedStateWithProfile = {
  orders: [],
  total: 0,
  totalToday: 0,
  profileOrders: [],
  isLoading: false,
  isProfileLoading: false,
  error: null,
};

export const getFeed = createAsyncThunk('feed/getAll', getFeedsApi);
export const getProfileOrders = createAsyncThunk('feed/getProfileOrders', getOrdersApi);

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFeed.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getFeed.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(getFeed.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Не удалось загрузить ленту';
      })
      .addCase(getProfileOrders.pending, (state) => {
        state.isProfileLoading = true;
        state.error = null;
      })
      .addCase(getProfileOrders.fulfilled, (state, action) => {
        state.isProfileLoading = false;
        state.profileOrders = action.payload;
      })
      .addCase(getProfileOrders.rejected, (state, action) => {
        state.isProfileLoading = false;
        state.error = action.error.message ?? 'Не удалось загрузить заказы';
      });
  },
});

export const feedReducer = feedSlice.reducer;
