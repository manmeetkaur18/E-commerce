import addToCartModel from "../../models/cartProduct.js";

const addToCartController = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.userId;

    if (!productId) {
      return res.status(400).json({
        message: "Product ID is required",
        success: false,
        error: true
      });
    }

    // ✅ Check product only for current user
    const existingItem = await addToCartModel.findOne({ productId, userId });

    if (existingItem) {
      return res.json({
        message: "Product already exists in cart",
        success: false,
        error: true
      });
    }

    const newItem = new addToCartModel({
      productId,
      userId,
      quantity: 1
    });

    const savedItem = await newItem.save();

    return res.json({
      data: savedItem,
      message: "Product added to cart",
      success: true,
      error: false
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Error adding product to cart",
      error: true,
      success: false
    });
  }
};

export default addToCartController;
