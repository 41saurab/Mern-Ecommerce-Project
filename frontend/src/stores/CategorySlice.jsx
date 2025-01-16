import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { categorySvc } from "../pages/categories/CategoryService";

export const categoryCreate = createAsyncThunk("category/categoryCreate", async (data, thunkAPI) => {
    try {
        const response = await categorySvc.createCategory(data);
        return response;
    } catch (exception) {
        throw exception;
    }
});

export const getCatList = createAsyncThunk("category/getCatList", async (data, thunkAPI) => {
    try {
        const response = await categorySvc.getCategoryList({ page: data.page, search: data.search });
        return response;
    } catch (exception) {
        throw exception;
    }
});

const CategorySlice = createSlice({
    name: "category",
    initialState: {
        all: null,
    },

    reducers: {
        listAll: (state, action) => {
            state.all = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(categoryCreate.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(categoryCreate.fulfilled, (state, action) => {
                state.loading = false;
            })
            .addCase(categoryCreate.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error ? action.error.message : "Unknown error";
            })
            .addCase(getCatList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getCatList.fulfilled, (state, action) => {
                state.loading = false;
                state.all = action.payload.data;
            })
            .addCase(getCatList.rejected, (state, action) => {
                state.loading = false;
                state.all = null;
                state.error = action.error.message;
            });
    },
});

export const { listAll } = CategorySlice.actions;

export default CategorySlice.reducer;
