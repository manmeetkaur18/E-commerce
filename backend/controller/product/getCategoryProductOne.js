import productModel from "../../models/productModel.js";

const getCategoryProduct = async (req, res) => {
  try {
    const categories = await productModel.distinct("category");
    
    const products = await Promise.all(
      categories.map(async (category) => {
        return await productModel.findOne({ category });
      })
    );

    const filteredProducts = products.filter(Boolean); // remove nulls if any

    return res.json({
      message: "Category-wise sample products",
      data: filteredProducts,
      success: true,
      error: false
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Server error fetching category data",
      error: true,
      success: false
    });
  }
};

export default getCategoryProduct;
