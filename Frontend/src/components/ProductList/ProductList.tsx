import React, { useEffect } from "react";
import { useProducts } from "../../hooks/useProducts";
import {
  fetchProducts,
  setSort,
  deleteProduct,
  fetchCategories,
} from "../../store/productSlice";
import { SortOption, Product } from "../../types/product";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.scss";

interface ProductListProps {
  onEditProduct: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  onEditProduct,
  onViewProduct,
}) => {
  const { sortedProducts, loading, error, sortBy, dispatch } = useProducts();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSort(e.target.value as SortOption));
  };

  const handleDelete = (id: string | number) => {
    if (window.confirm("Вы уверены, что хотите удалить этот товар?")) {
      dispatch(deleteProduct(id));
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Загрузка товаров...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <div className={styles.errorIcon}>⚠️</div>
        <h3>Ошибка загрузки товаров</h3>
        <p>{error}</p>
        <button
          className={styles.retryButton}
          onClick={() => dispatch(fetchProducts())}
        >
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <div className={styles.sortContainer}>
          <label htmlFor="sort" className={styles.sortLabel}>
            Сортировка:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={handleSortChange}
            className={styles.sortSelect}
          >
            <option value="none">Без сортировки</option>
            <option value="price_asc">Цена: по возрастанию</option>
            <option value="price_desc">Цена: по убыванию</option>
            <option value="rating_asc">Рейтинг: по возрастанию</option>
            <option value="rating_desc">Рейтинг: по убыванию</option>
          </select>
        </div>

        <div className={styles.results}>
          Найдено товаров: {sortedProducts.length}
        </div>
      </div>

      <div className={styles.grid}>
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={onEditProduct}
            onDelete={handleDelete}
            onView={onViewProduct}
          />
        ))}
      </div>

      {sortedProducts.length === 0 && !loading && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📦</div>
          <h3>Товары не найдены</h3>
          <p>Добавьте первый товар!</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
