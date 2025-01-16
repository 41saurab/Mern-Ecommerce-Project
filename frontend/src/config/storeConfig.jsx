import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "../stores/CategorySlice";
import cartReducer from "../stores/CartSlice";

const storeConfig = configureStore({
    reducer: {
        category: categoryReducer,
        cart: cartReducer,
    },
});

export default storeConfig;
