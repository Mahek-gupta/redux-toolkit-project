// import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
// import axios from 'axios'


// export const loginUser = createAsyncThunk(
//     'auth/loginUser', async(credentials, { rejectWithValue })=>{
//         try{
// const res = await axios.post('https://api.github.com/users', credentials)
// console.log(res) }
// catch(error){
//     return rejectWithValue("login failed")
// }
//     }
// )

// const authSlice = createSlice({
//     name:"authSlice",
//     intialState:{
//   user: JSON.parse(localStorage.getItem('user')) || null,
//     token: localStorage.getItem('token') || null,
//     role: JSON.parse(localStorage.getItem('user'))?.role || null, // 'admin' | 'vendor'
//     isAuthenticated: !!localStorage.getItem('token'),
//     loading: false,
//     error: null,
// },
// reducers: {
//     logOut:(state)=>{
//         state.user = null;
//       state.token = null;
//       state.role = null;
//       state.isAuthenticated = false;
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//     },
//     clearError: (state)=>{
//         state.error = null
//     }
// },
// extraReducers:(builder)=>{
//  builder
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.isAuthenticated = true;
//         state.user = action.payload.user;
//         state.token = action.payload.token;
//         state.role = action.payload.user.role; // रोल सेट करना (Admin/Vendor)
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
// }
// })
// export const {logOut, clearError} = authSlice.actions
// export default authSlice.reducer

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Login Action
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      // नकली API कॉल (इसे अपने Backend URL से बदलें)
      const response = await axios.post('https://api.example.com/login', credentials);
      const { token, user } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login Failed");
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    role: JSON.parse(localStorage.getItem('user'))?.role || null,
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.clear();
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.user.role;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;