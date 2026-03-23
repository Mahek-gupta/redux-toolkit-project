import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async () => {
  const response = await axios.get('https://api.example.com/vendor/orders');
  return response.data;
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orderList: [],
    status: 'idle', // 'loading' | 'succeeded' | 'failed'
    filterStatus: 'all',
  },
  reducers: {
    updateOrderStatus: (state, action) => {
      const { id, newStatus } = action.payload;
      const order = state.orderList.find(o => o.id === id);
      if (order) order.status = newStatus;
    },
    setOrderFilter: (state, action) => {
      state.filterStatus = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orderList = action.payload;
      });
  }
});

export const { updateOrderStatus, setOrderFilter } = orderSlice.actions;
export default orderSlice.reducer;