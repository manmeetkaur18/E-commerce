import productModel from "../../models/productModel.js";

const searchProduct = async (req, res) => {
  try {
    const query = req.query.q || "";

    if (!query.trim()) {
      return res.status(400).json({
        message: "Query parameter 'q' is required",
        error: true,
        success: false,
      });
    }

    const regex = new RegExp(query, "i"); // case-insensitive search

    const products = await productModel.find({
      $or: [
        { productName: regex },
        { category: regex }
      ]
    });

    return res.json({
      data: products,
      message: "Search product list fetched successfully",
      error: false,
      success: true,
    });

  } catch (err) {
    console.error("Search Product Error:", err.message);
    return res.status(500).json({
      message: err.message || "Something went wrong",
      error: true,
      success: false
    });
  }
};

export default searchProduct;
