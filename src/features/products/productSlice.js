// import { createSlice } from '@reduxjs/toolkit';
// import { fetchVendorProducts, addProduct, deleteProduct, updateProduct } from './productThunks';

// const productSlice = createSlice({
//   name: 'products',
//   initialState: {
//     items: [],
//     loading: false,
//     error: null,
//     searchQuery: '',
//   },
//   reducers: {
//     setSearchQuery: (state, action) => {
//       state.searchQuery = action.payload;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch Products
//       .addCase(fetchVendorProducts.pending, (state) => { state.loading = true; })
//       .addCase(fetchVendorProducts.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload;
//       })
//       .addCase(fetchVendorProducts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Add Product
//       .addCase(addProduct.fulfilled, (state, action) => {
//         state.items.unshift(action.payload); // नया प्रोडक्ट सबसे ऊपर जोड़ें
//       })
//       // Delete Product
//       .addCase(deleteProduct.fulfilled, (state, action) => {
//         state.items = state.items.filter(item => item.id !== action.payload);
//       })
//       // Update Product
//       .addCase(updateProduct.fulfilled, (state, action) => {
//         const index = state.items.findIndex(item => item.id === action.payload.id);
//         if (index !== -1) state.items[index] = action.payload;
//       });
//   },
// });

// export const { setSearchQuery } = productSlice.actions;
// export default productSlice.reducer;
// import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
// import axios from 'axios'

// export const fetchProducts = createAsyncThunk('products/fetchProducts',async(creditienls, {rejectWithValue})=>{
//  try{
//   const res= await axios.get('https://fakestoreapi.com/products?limit=8', creditienls)
//   return res.data
//  } catch(error){
//   return  rejectWithValue(" api data is not loading")
//  }
// })
// const saveToLocalStorage = (cart) => {
//   localStorage.setItem('omniCart', JSON.stringify(cart));
// };
// const productSlice = createSlice({
//   name:'productSlice',
//   initialState:{
//     items:[],
//     cart:JSON.parse(localStorage.getItem('omniCart')) || [],
//     loading: false,
//     error:null
//   },
//   reducers: {
//   // --- Add to Cart का लॉजिक ---
//     addToCart: (state, action) => {
//       // चेक करें कि क्या आइटम पहले से कार्ट में है?
//       const existingItem = state.cart.find(item => item.id === action.payload.id);
      
//       if (existingItem) {
//         // अगर आइटम पहले से है, तो सिर्फ उसकी क्वांटिटी 1 बढ़ा दो
//         existingItem.quantity ++;
//       } else {
//         state.cart.push({...action.payload, quantity:1});
//       }
//       saveToLocalStorage(state.cart);
//     },
//      // क्वांटिटी बढ़ाने या घटाने के लिए नया रिड्यूसर
//     updateQuantity: (state, action) => {
//       const { id, type } = action.payload; // type होगा 'inc' या 'dec'
//       const item = state.cart.find(item => item.id === id);
      
//       if (item) {
//         if (type === 'inc') {
//           item.quantity ++;
//         } else if (type === 'dec' && item.quantity > 1) {
//           item.quantity --;
//         }
//       }
//       saveToLocalStorage(state.cart);
//     },
//     deleteItem: (state, action) =>{
//      state.cart = state.cart.filter(item=> item.id !== action.payload)
//      saveToLocalStorage(state.cart);
//     }
//   },
//   extraReducers: (builder)=>{
//     builder
//     .addCase(fetchProducts.pending, (state)=>{
// state.loading = true
//     })
//     .addCase(fetchProducts.fulfilled, (state, action)=>{
//       state.items = action.payload,
//       state.loading = false
//     })
//     .addCase(fetchProducts.rejected, (state, action)=>{
//       state.loading = false,
//       state.error = action.payload
//     })
//   }
// })
// export const {addToCart, deleteItem, updateQuantity} =   productSlice.actions
// export default productSlice.reducer

// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // 1. API Fetching (Axios के साथ बेहतर Error Handling)
// export const fetchProducts = createAsyncThunk(
//   'products/fetchProducts',
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await axios.get('https://fakestoreapi.com/products');
//       return res.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data || "API से डेटा लोड नहीं हो सका");
//     }
//   }
// );

// // 2. Helper function to sync with LocalStorage
// const syncLocalStorage = (cart) => {
//   localStorage.setItem('omniCart', JSON.stringify(cart));
// };

// const productSlice = createSlice({
//   name: 'product',
//   initialState: {
//     items: [],
//     // LocalStorage से डेटा सुरक्षित तरीके से उठाना
//     cart: JSON.parse(localStorage.getItem('omniCart')) || [],
//     loading: false,
//     error: null
//   },
//   reducers: {
//     // --- Add to Cart ---
//     addToCart: (state, action) => {
//       const existingItem = state.cart.find(item => item.id === action.payload.id);
      
//       if (existingItem) {
//         existingItem.quantity += 1;
//       } else {
//         // नया आइटम जोड़ते समय quantity सुनिश्चित करना
//         state.cart.push({ ...action.payload, quantity: 1 });
//       }
//       syncLocalStorage(state.cart);
//     },

//     // --- Update Quantity (Increment/Decrement) ---
//     updateQuantity: (state, action) => {
//       const { id, type } = action.payload;
//       const item = state.cart.find(item => item.id === id);
      
//       if (item) {
//         if (type === 'inc') {
//           item.quantity += 1;
//         } else if (type === 'dec' && item.quantity > 1) {
//           item.quantity -= 1;
//         }
//       }
//       syncLocalStorage(state.cart);
//     },

//     // --- Remove Item ---
//     removeFromCart: (state, action) => {
//       state.cart = state.cart.filter(item => item.id !== action.payload);
//       syncLocalStorage(state.cart);
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchProducts.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchProducts.fulfilled, (state, action) => {
//         state.items = action.payload;
//         state.loading = false;
//       })
//       .addCase(fetchProducts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   }
// });

// export const { addToCart, updateQuantity, removeFromCart } = productSlice.actions;
// export default productSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// 1. API Fetching
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get('https://fakestoreapi.com/products');
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "API से डेटा लोड नहीं हो सका");
    }
  }
);

// Helper function to sync with LocalStorage
const syncLocalStorage = (cart) => {
  localStorage.setItem('omniCart', JSON.stringify(cart));
};

// LocalStorage से डेटा सुरक्षित तरीके से निकालने के लिए Helper
const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem('omniCart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    return [];
  }
};

const productSlice = createSlice({
  name: 'product',
  initialState: {
    items: [],
    cart: getInitialCart(),
    loading: false,
    error: null
  },
  reducers: {
    // --- Add to Cart ---
    addToCart: (state, action) => {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
      syncLocalStorage(state.cart);
    },

    // --- Update Quantity (Increment/Decrement) ---
    updateQuantity: (state, action) => {
      const { id, type } = action.payload;
      const item = state.cart.find(item => item.id === id);
      
      if (item) {
        if (type === 'inc') {
          item.quantity += 1;
        } else if (type === 'dec' && item.quantity > 1) {
          item.quantity -= 1;
        }
      }
      syncLocalStorage(state.cart);
    },

    // --- Remove Item ---
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
      syncLocalStorage(state.cart);
    },

    // --- Clear Cart (ऑर्डर सक्सेस के बाद के लिए ज़रूरी) ---
    clearCart: (state) => {
      state.cart = [];
      localStorage.removeItem('omniCart'); // LocalStorage भी साफ़ करें
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

// clearCart को भी यहाँ एक्सपोर्ट करें
export const { addToCart, updateQuantity, removeFromCart, clearCart } = productSlice.actions;
export default productSlice.reducer;