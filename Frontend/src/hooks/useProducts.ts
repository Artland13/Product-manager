import { useDispatch, useSelector } from "react-redux";
import { useCallback } from "react";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import type { SortOption, Product } from "../types/product";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useProducts = () => {
  const dispatch = useAppDispatch();

  const { items, categories, loading, error, sortBy } = useAppSelector(
    (state) => state.products
  );

  const sortedProducts = useCallback((): Product[] => {
    const productsCopy = [...items];

    switch (sortBy) {
      case "price_asc":
        return productsCopy.sort((a, b) => a.price - b.price);
      case "price_desc":
        return productsCopy.sort((a, b) => b.price - a.price);
      case "rating_asc":
        return productsCopy.sort((a, b) => a.rating.rate - b.rating.rate);
      case "rating_desc":
        return productsCopy.sort((a, b) => b.rating.rate - a.rating.rate);
      default:
        return productsCopy;
    }
  }, [items, sortBy]);

  return {
    products: items,
    sortedProducts: sortedProducts(),
    categories,
    loading,
    error,
    sortBy,
    dispatch,
  };
};
