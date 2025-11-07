import productModel from "../../models/productModel.js";

const getProductController = async (req, res) => {
  try {
    const allProduct = await productModel.find().sort({ createdAt: -1 });

    return res.json({
      message: "All Products fetched successfully",
      success: true,
      error: false,
      data: allProduct
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Something went wrong while fetching products",
      error: true,
      success: false
    });
  }
};

export default getProductController;
