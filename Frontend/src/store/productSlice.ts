import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type {
  Product,
  CreateProductRequest,
  SortOption,
  ProductsState,
} from "../types/product";
import { productsApi } from "../services/api";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await productsApi.getAll();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error || "Не удалось загрузить товары"
      );
    }
  }
);

export const createProduct = createAsyncThunk(
  "products/create",
  async (productData: CreateProductRequest, { rejectWithValue }) => {
    try {
      const response = await productsApi.create(productData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error || "Не удалось создать товар"
      );
    }
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async (
    { id, data }: { id: string | number; data: Partial<Product> },
    { rejectWithValue }
  ) => {
    try {
      const response = await productsApi.update(id, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error || "Не удалось обновить товар"
      );
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: string | number, { rejectWithValue }) => {
    try {
      await productsApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error || "Не удалось удалить товар"
      );
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await productsApi.getCategories();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.error || "Не удалось загрузить категории"
      );
    }
  }
);

const initialState: ProductsState = {
  items: [],
  categories: [],
  loading: false,
  error: null,
  sortBy: "none",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSort: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const { setSort, clearError } = productsSlice.actions;
export default productsSlice.reducer;