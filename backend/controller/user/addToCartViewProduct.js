import addToCartModel from "../../models/cartProduct.js";

const addToCartViewProduct = async (req, res) => {
  try {
    const userId = req.userId;

    const cartItems = await addToCartModel
      .find({ userId })
      .populate("productId");

    return res.json({
      data: cartItems || [],
      message: "Cart products fetched",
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

export default addToCartViewProduct;
