import React from "react";
import { Product } from "../../types/product";
import styles from "./ProductModal.module.scss";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onEdit: (product: Product) => void;
  onDelete: (id: string | number) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onEdit,
  onDelete,
}) => {
  const handleEdit = () => {
    onEdit(product);
  };

  const handleDelete = () => {
    if (window.confirm("Вы уверены, что хотите удалить этот товар?")) {
      onDelete(product.id);
      onClose();
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>

        <div className={styles.content}>
          <div className={styles.imageSection}>
            <img
              src={product.image}
              alt={product.title}
              className={styles.image}
            />
          </div>

          <div className={styles.detailsSection}>
            <h2 className={styles.title}>{product.title}</h2>

            <div className={styles.price}>${product.price}</div>

            <div className={styles.category}>
              <span className={styles.categoryBadge}>{product.category}</span>
            </div>

            <div className={styles.rating}>
              <div className={styles.stars}>
                {"★".repeat(Math.round(product.rating.rate))}
                {"☆".repeat(5 - Math.round(product.rating.rate))}
              </div>
              <span className={styles.ratingText}>
                {product.rating.rate} из 5 ({product.rating.count} отзывов)
              </span>
            </div>

            <div className={styles.description}>
              <h4>Описание</h4>
              <p>{product.description}</p>
            </div>

            <div className={styles.actions}>
              <button className={styles.editButton} onClick={handleEdit}>
                ✏️Редактировать
              </button>
              <button className={styles.deleteButton} onClick={handleDelete}>
                🗑️ Удалить
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
