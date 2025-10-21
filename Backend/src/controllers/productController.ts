import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { Product, CreateProductRequest } from "../types/product";
import {
  products,
  getNextId,
  findProductIndexById,
  findProductById,
} from "../data/productsData";

const handleError = (res: Response, error: unknown, message: string) => {
  console.error(message, error);
  res.status(500).json({
    error: "Internal server error",
    details: message,
  });
};

export const getAllProducts = (req: Request, res: Response): void => {
  try {
    res.json(products);
  } catch (error) {
    handleError(res, error, "Failed to fetch products");
  }
};

export const getProductById = (req: Request, res: Response): void => {
  try {
    const product = findProductById(req.params.id);

    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    res.json(product);
  } catch (error) {
    handleError(res, error, "Failed to fetch product by ID");
  }
};

export const createProduct = (
  req: Request<{}, {}, CreateProductRequest>,
  res: Response
): void => {
  try {
    const { title, price, description, category, image } = req.body;

    if (!title || !price || !description || !category || !image) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }

    if (typeof price !== "number" || price < 0) {
      res.status(400).json({ error: "Price must be a positive number" });
      return;
    }

    const newProduct: Product = {
      id: getNextId(),
      title: title.trim(),
      price: Number(price.toFixed(2)),
      description: description.trim(),
      category: category.trim(),
      image: image.trim(),
      rating: { rate: 0, count: 0 },
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
  } catch (error) {
    handleError(res, error, "Failed to create product");
  }
};

export const updateProduct = (
  req: Request<{ id: string }, {}, Partial<CreateProductRequest>>,
  res: Response
): void => {
  try {
    const productIndex = findProductIndexById(req.params.id);

    if (productIndex === -1) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    if (
      req.body.price !== undefined &&
      (typeof req.body.price !== "number" || req.body.price < 0)
    ) {
      res.status(400).json({ error: "Price must be a positive number" });
      return;
    }

    const updatedProduct = {
      ...products[productIndex],
      ...req.body,
      id: products[productIndex].id,
    };

    if (updatedProduct.title)
      updatedProduct.title = updatedProduct.title.trim();
    if (updatedProduct.description)
      updatedProduct.description = updatedProduct.description.trim();
    if (updatedProduct.category)
      updatedProduct.category = updatedProduct.category.trim();
    if (updatedProduct.image)
      updatedProduct.image = updatedProduct.image.trim();
    if (updatedProduct.price)
      updatedProduct.price = Number(updatedProduct.price.toFixed(2));

    products[productIndex] = updatedProduct;
    res.json(updatedProduct);
  } catch (error) {
    handleError(res, error, "Failed to update product");
  }
};

export const deleteProduct = (req: Request, res: Response): void => {
  try {
    const productIndex = findProductIndexById(req.params.id);

    if (productIndex === -1) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    const deletedProduct = products.splice(productIndex, 1)[0];
    res.json({
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (error) {
    handleError(res, error, "Failed to delete product");
  }
};

export const getProductsByCategory = (req: Request, res: Response): void => {
  try {
    const { category } = req.params;
    const filteredProducts = products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );

    res.json(filteredProducts);
  } catch (error) {
    handleError(res, error, "Failed to fetch products by category");
  }
};

export const getCategories = (req: Request, res: Response): void => {
  try {
    const categories = [
      ...new Set(products.map((product) => product.category)),
    ];
    res.json(categories);
  } catch (error) {
    handleError(res, error, "Failed to fetch categories");
  }
};
