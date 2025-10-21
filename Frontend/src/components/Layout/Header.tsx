import React from "react";
import styles from "./Header.module.scss";

interface HeaderProps {
  onAddProduct: () => void;
  productCount: number;
}

const Header: React.FC<HeaderProps> = ({ onAddProduct, productCount }) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>🛍️ Менеджер товаров</h1>
          <span className={styles.count}>{productCount} товары</span>
        </div>
        <button className={styles.addButton} onClick={onAddProduct}>
          + Добавить товар
        </button>
      </div>
    </header>
  );
};

export default Header;
