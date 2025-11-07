import addToCartModel from "../../models/cartProduct.js";

const addToCartViewProduct = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
        error: true
      });
    }

    const cartItems = await addToCartModel
      .find({ userId })
      .populate("productId");

    return res.json({
      data: cartItems || [],
      message: "Cart products fetched successfully",
      success: true,
      error: false
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Error fetching cart products",
      error: true,
      success: false
    });
  }
};

export default addToCartViewProduct;
