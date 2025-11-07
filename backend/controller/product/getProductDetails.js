import productModel from "../../models/productModel.js";

const getProductDetails = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        message: "Product ID is required",
        error: true,
        success: false
      });
    }

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
        error: true,
        success: false
      });
    }

    return res.json({
      data: product,
      message: "Product fetched successfully",
      success: true,
      error: false
    });

  } catch (err) {
    console.error("Get Product Details Error:", err.message);
    return res.status(500).json({
      message: err.message || "Something went wrong",
      error: true,
      success: false
    });
  }
};

export default getProductDetails;
