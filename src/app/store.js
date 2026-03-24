
import { configureStore } from "@reduxjs/toolkit";
import giveProduct from '@/features/products/productSlice'

 export const store = configureStore(
    {
        reducer:{
            product:giveProduct
        }
    }
 )