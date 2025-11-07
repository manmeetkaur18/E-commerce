import productModel from "../../models/productModel.js";

const getCategoryWiseProduct = async (req, res) => {
  try {
    const { category } = req.body || req.query;

    if (!category || category.length === 0) {
      return res.status(400).json({
        message: "Category is required",
        error: true,
        success: false
      });
    }

    const filter = Array.isArray(category)
      ? { category: { $in: category } }
      : { category };

    const product = await productModel.find(filter);

    return res.json({
      data: product,
      message: "Category wise products fetched",
      success: true,
      error: false
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Server error fetching category products",
      error: true,
      success: false
    });
  }
};

export default getCategoryWiseProduct;
