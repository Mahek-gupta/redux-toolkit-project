import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchSalesData = createAsyncThunk('analytics/fetchSalesData', async () => {
  // Mock Data for Charts
  return {
    revenue: 12500,
    totalSales: 450,
    graphData: [
      { name: 'Jan', sales: 4000 },
      { name: 'Feb', sales: 3000 },
      { name: 'Mar', sales: 5000 },
    ]
  };
});

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    stats: { revenue: 0, totalSales: 0 },
    chartData: [],
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSalesData.pending, (state) => { state.loading = true; })
      .addCase(fetchSalesData.fulfilled, (state, action) => {
        state.loading = false;
        state.stats.revenue = action.payload.revenue;
        state.stats.totalSales = action.payload.totalSales;
        state.chartData = action.payload.graphData;
      });
  }
});

export default analyticsSlice.reducer;