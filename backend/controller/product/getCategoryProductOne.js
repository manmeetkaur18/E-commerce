import productModel from "../../models/productModel.js";

const getCategoryProduct = async (req, res) => {
  try {
    // Fetch all distinct categories
    const categories = await productModel.distinct("category");

    // Get one product per category (latest created)
    const products = await productModel.aggregate([
      { $match: { category: { $in: categories } } },
      { $sort: { createdAt: -1 } },  // optional: latest first
      { $group: { _id: "$category", doc: { $first: "$$ROOT" } } },
      { $replaceRoot: { newRoot: "$doc" } }
    ]);

    return res.json({
      message: "Category-wise sample products fetched successfully",
      data: products,
      success: true,
      error: false
    });

  } catch (err) {
    console.error("Get Category Product Error:", err.message);
    return res.status(500).json({
      message: err.message || "Server error fetching category data",
      error: true,
      success: false
    });
  }
};

export default getCategoryProduct;
