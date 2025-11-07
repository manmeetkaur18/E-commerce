import uploadProductPermission from "../../helpers/permission.js";
import productModel from "../../models/productModel.js";

const updateProductController = async (req, res) => {
  try {
    const userId = req.userId;
    if (!uploadProductPermission(userId)) {
      return res.status(403).json({
        message: "Permission denied",
        success: false,
        error: true,
      });
    }

    const { _id, ...updateFields } = req.body;

    if (!_id) {
      return res.status(400).json({
        message: "Product ID (_id) is required",
        success: false,
        error: true,
      });
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      _id,
      updateFields,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
        error: true,
      });
    }

    return res.json({
      message: "Product updated successfully",
      data: updatedProduct,
      success: true,
      error: false,
    });

  } catch (err) {
    console.error("Update Product Error:", err.message);
    return res.status(500).json({
      message: err.message || "Internal Server Error",
      success: false,
      error: true,
    });
  }
};

export default updateProductController;
