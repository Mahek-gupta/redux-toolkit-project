
// import { configureStore } from '@reduxjs/toolkit';
// import authReducer from '../features/auth/authSlice';
// import productReducer from '../features/products/productSlice';
// import orderReducer from '../features/orders/orderSlice';
// import analyticsReducer from '../features/analytics/analyticsSlice';



// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     products: productReducer,
//     orders: orderReducer,
//     analytics: analyticsReducer,
//   },
//   // Redux DevTools और Thunk इसमें पहले से इनेबल हैं
// });

// export default store;
import { configureStore } from "@reduxjs/toolkit";
import giveProduct from '../features/products/productSlice'

 export const store = configureStore(
    {
        reducer:{
            app:giveProduct
        }
    }
 )