import React, { useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import Header from "./components/Layout/Header";
import ProductList from "./components/ProductList/ProductList";
import ProductForm from "./components/ProductForm/ProductForm";
import ProductModal from "./components/ProductModal/ProductModal";
import type { Product, CreateProductRequest } from "./types/product";
import { useAppDispatch, useAppSelector } from "./hooks/useProducts";
import { createProduct, updateProduct } from "./store/productSlice";
import "./index.scss";

const AppContent: React.FC = () => {
  const dispatch = useAppDispatch();

  const { items: products, loading } = useAppSelector(
    (state) => state.products
  );

  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const handleCreateProduct = async (data: CreateProductRequest) => {
    setFormLoading(true);
    try {
      await dispatch(createProduct(data)).unwrap();
      setShowForm(false);
    } catch (error) {
      console.error("Ошибка создания товара:", error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditProduct = async (data: CreateProductRequest) => {
    if (editingProduct) {
      setFormLoading(true);
      try {
        await dispatch(
          updateProduct({
            id: editingProduct.id,
            data,
          })
        ).unwrap();
        setEditingProduct(null);
      } catch (error) {
        console.error("Ошибка обновления товара:", error);
      } finally {
        setFormLoading(false);
      }
    }
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleEditInModal = (product: Product) => {
    setSelectedProduct(null);
    setEditingProduct(product);
  };

  const handleDeleteInModal = (id: string | number) => {
    setSelectedProduct(null);
  };

  return (
    <div className="app">
      <Header
        onAddProduct={() => setShowForm(true)}
        productCount={products.length}
      />

      <main className="main-content">
        <ProductList
          onEditProduct={setEditingProduct}
          onViewProduct={handleViewProduct}
        />
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-container">
            <ProductForm
              onSubmit={handleCreateProduct}
              onCancel={() => setShowForm(false)}
              loading={formLoading}
            />
          </div>
        </div>
      )}

      {editingProduct && (
        <div className="modal-overlay">
          <div className="modal-container">
            <ProductForm
              product={editingProduct}
              onSubmit={handleEditProduct}
              onCancel={() => setEditingProduct(null)}
              loading={formLoading}
            />
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onEdit={handleEditInModal}
          onDelete={handleDeleteInModal}
        />
      )}

      {loading && (
        <div className="global-loading">
          <div className="loading-spinner"></div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
