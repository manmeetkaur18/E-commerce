import productModel from "../../models/productModel.js";

const filterProductController = async (req, res) => {
  try {
    const categoryList = req.body?.category || [];

    if (!Array.isArray(categoryList)) {
      return res.status(400).json({
        message: "Category must be an array",
        error: true,
        success: false
      });
    }

    const products = await productModel.find({
      category: { $in: categoryList }
    });

    return res.json({
      data: products,
      message: "Filtered products",
      error: false,
      success: true
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Server error while filtering products",
      error: true,
      success: false
    });
  }
};

export default filterProductController;
