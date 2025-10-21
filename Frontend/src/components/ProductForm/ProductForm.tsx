import React, { useState, useEffect } from "react";
import { Product, CreateProductRequest } from "../../types/product";
import { useProducts } from "../../hooks/useProducts";
import styles from "./ProductForm.module.scss";

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: CreateProductRequest) => void;
  onCancel: () => void;
  loading?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({
  product,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const { categories } = useProducts();
  const [formData, setFormData] = useState<CreateProductRequest>({
    title: "",
    price: 0,
    description: "",
    category: "",
    image: "",
  });

  const [errors, setErrors] = useState<Partial<CreateProductRequest>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
      });
    } else if (categories.length > 0) {
      setFormData((prev) => ({
        ...prev,
        category: categories[0],
      }));
    }
  }, [product, categories]);

  const validateForm = (): boolean => {
    const newErrors: Partial<CreateProductRequest> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Название обязательно для заполнения";
    }

    if (formData.price <= 0) {
      newErrors.price = "Цена должна быть больше 0";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Описание обязательно для заполнения";
    }

    if (!formData.category) {
      newErrors.category = "Категория обязательна для выбора";
    }

    if (!formData.image.trim()) {
      newErrors.image = "URL изображения обязателен для заполнения";
    } else if (!isValidUrl(formData.image)) {
      newErrors.image = "Пожалуйста, введите корректный URL";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));

    if (errors[name as keyof CreateProductRequest]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>
        {product ? "Редактировать товар" : "Добавить новый товар"}
      </h2>

      <div className={styles.formGroup}>
        <label htmlFor="title" className={styles.label}>
          Название товара *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`${styles.input} ${errors.title ? styles.error : ""}`}
          placeholder="Введите название товара"
        />
        {errors.title && (
          <span className={styles.errorText}>{errors.title}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="price" className={styles.label}>
          Цена ($) *
        </label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          step="0.01"
          min="0"
          className={`${styles.input} ${errors.price ? styles.error : ""}`}
          placeholder="0.00"
        />
        {errors.price && (
          <span className={styles.errorText}>{errors.price}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Описание *
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className={`${styles.textarea} ${
            errors.description ? styles.error : ""
          }`}
          placeholder="Введите описание товара"
        />
        {errors.description && (
          <span className={styles.errorText}>{errors.description}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="category" className={styles.label}>
          Категория *
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={`${styles.select} ${errors.category ? styles.error : ""}`}
        >
          <option value="">Выберите категорию</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category && (
          <span className={styles.errorText}>{errors.category}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="image" className={styles.label}>
          URL изображения *
        </label>
        <input
          type="url"
          id="image"
          name="image"
          value={formData.image}
          onChange={handleChange}
          className={`${styles.input} ${errors.image ? styles.error : ""}`}
          placeholder="https://example.com/image.jpg"
        />
        {errors.image && (
          <span className={styles.errorText}>{errors.image}</span>
        )}

        {formData.image && isValidUrl(formData.image) && (
          <div className={styles.imagePreview}>
            <img
              src={formData.image}
              alt="Preview"
              className={styles.previewImage}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          onClick={onCancel}
          className={styles.cancelButton}
          disabled={loading}
        >
          Отмена
        </button>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={loading}
        >
          {loading
            ? "Сохранение..."
            : product
            ? "Обновить товар"
            : "Создать товар"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
