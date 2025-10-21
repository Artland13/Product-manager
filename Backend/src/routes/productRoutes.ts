import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getCategories,
} from "../controllers/productController";

const router = express.Router();

const validateProductData = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  const { title, price, description, category, image } = req.body;

  if (!title || !price || !description || !category || !image) {
    return res.status(400).json({
      error: "Missing required fields",
      required: ["title", "price", "description", "category", "image"],
    });
  }

  next();
};

const validateProductId = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: "Product ID is required" });
  }

  next();
};

router.get("/", getAllProducts);

router.get("/categories", getCategories);

router.get("/category/:category", getProductsByCategory);

router.get("/:id", validateProductId, getProductById);

router.post("/", validateProductData, createProduct);

router.put("/:id", validateProductId, updateProduct);

router.delete("/:id", validateProductId, deleteProduct);

export default router;
