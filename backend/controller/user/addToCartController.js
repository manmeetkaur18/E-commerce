import addToCartModel from "../../models/cartProduct.js";
import productModel from "../../models/productModel.js";

const addToCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.userId;

    if (!productId) {
      return res.status(400).json({
        message: "Product ID required",
        success: false,
        error: true,
      });
    }

    const productExists = await productModel.findById(productId);
    if (!productExists) {
      return res.status(404).json({
        message: "Product does not exist",
        success: false,
        error: true,
      });
    }

    const existingItem = await addToCartModel.findOne({ productId, userId });
    if (existingItem) {
      return res.status(409).json({
        message: "Product already exists in cart",
        success: false,
        error: true,
      });
    }

    const savedItem = await addToCartModel.create({
      productId,
      userId,
      quantity: 1,
    });

    return res.status(201).json({
      data: savedItem,
      message: "Product added to cart",
      success: true,
      error: false,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
      success: false,
      error: true,
    });
  }
};

export default addToCartController;
