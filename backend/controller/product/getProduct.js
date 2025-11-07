import productModel from "../../models/productModel.js";

const getProductController = async (req, res) => {
  try {
    const allProducts = await productModel.find().sort({ createdAt: -1 });

    return res.json({
      message: "All products fetched successfully",
      success: true,
      error: false,
      data: allProducts
    });

  } catch (err) {
    console.error("Get Product Error:", err.message);
    return res.status(500).json({
      message: err.message || "Something went wrong while fetching products",
      error: true,
      success: false
    });
  }
};

export default getProductController;
