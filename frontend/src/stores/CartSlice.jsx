import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { cartSvc } from "../pages/cart/CartService";

export const getMyCartItems = createAsyncThunk("cart/getMyCartItems", async () => {
    try {
        const response = await cartSvc.getMyCart();
        let totalItems = 0;
        if (response.details) {
            response.details.map((cartItem) => {
                totalItems += +cartItem.quantity;
            });
            return {
                cart: response.details,
                counter: totalItems,
            };
        } else {
            return {
                cart: null,
                counter: 0,
            };
        }
    } catch (exception) {}
});

const CartSlicer = createSlice({
    name: "cart",
    initialState: {
        cart: null,
        counter: 0,
    },
    reducers: {
        resetCart: (state, action) => {
            state.cart = null;
            state.counter = 0;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(getMyCartItems.fulfilled, (state, action) => {
            const { cart, counter } = action.payload;
            state.cart = cart;
            state.counter = counter;
        });
        builder.addCase(getMyCartItems.rejected, (state, action) => {});
    },
});

export const { resetCart } = CartSlicer.actions;
export default CartSlicer.reducer;
