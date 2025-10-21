import React from "react";
import { Product } from "../../types/product";
import styles from "./ProductCard.module.scss";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string | number) => void;
  onView: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onEdit,
  onDelete,
  onView,
}) => {
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(product);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
  };

  return (
    <div className={styles.card} onClick={() => onView(product)}>
      <div className={styles.imageContainer}>
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.jpg";
          }}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>${product.price}</p>
        <span className={styles.category}>{product.category}</span>

        <div className={styles.rating}>
          <span className={styles.stars}>
            {"★".repeat(Math.round(product.rating.rate))}
            {"☆".repeat(5 - Math.round(product.rating.rate))}
          </span>
          <span className={styles.ratingText}>
            {product.rating.rate} ({product.rating.count})
          </span>
        </div>

        <div className={styles.actions}>
          <button className={styles.editButton} onClick={handleEdit}>
            Редактировать
          </button>
          <button className={styles.deleteButton} onClick={handleDelete}>
            Удалить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
