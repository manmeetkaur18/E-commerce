import productModel from "../../models/productModel.js";

const getCategoryWiseProduct = async (req, res) => {
  try {
    const category = req.body?.category || req.query?.category;

    if (!category) {
      return res.status(400).json({
        message: "Category is required",
        error: true,
        success: false
      });
    }

    // Normalize single category to array
    const filterCategory = Array.isArray(category) ? category : [category];

    const products = await productModel.find({ category: { $in: filterCategory } });

    return res.json({
      data: products,
      message: "Category-wise products fetched successfully",
      success: true,
      error: false
    });

  } catch (err) {
    console.error("Get Category Wise Product Error:", err.message);
    return res.status(500).json({
      message: err.message || "Server error fetching category products",
      error: true,
      success: false
    });
  }
};

export default getCategoryWiseProduct;
