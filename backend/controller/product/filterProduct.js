import productModel from "../../models/productModel.js";

const filterProductController = async (req, res) => {
  try {
    let categoryList = req.body?.category || [];

    // Normalize single category to array
    if (!Array.isArray(categoryList)) categoryList = [categoryList];

    if (categoryList.length === 0) {
      return res.status(400).json({
        message: "At least one category is required",
        error: true,
        success: false
      });
    }

    const products = await productModel.find({
      category: { $in: categoryList }
    });

    return res.json({
      data: products,
      message: "Filtered products fetched successfully",
      error: false,
      success: true
    });

  } catch (err) {
    console.error("Filter Product Error:", err.message);
    return res.status(500).json({
      message: err.message || "Server error while filtering products",
      error: true,
      success: false
    });
  }
};

export default filterProductController;
