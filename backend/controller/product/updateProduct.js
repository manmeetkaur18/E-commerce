import uploadProductPermission from "../../helpers/permission.js";
import productModel from "../../models/productModel.js";

const updateProductController = async (req, res) => {
  try {
    if (!uploadProductPermission(req.userId)) {
      throw new Error("Permission denied");
    }

    const { _id, ...resBody } = req.body;

    if (!_id) {
      throw new Error("Product ID is required");
    }

    const updatedProduct = await productModel.findByIdAndUpdate(
      _id,
      resBody,
      { new: true } // return updated product instead of old one
    );

    if (!updatedProduct) {
      throw new Error("Product not found");
    }

    return res.json({
      message: "Product updated successfully",
      data: updatedProduct,
      success: true,
      error: false,
    });

  } catch (err) {
    return res.status(400).json({
      message: err.message || "Something went wrong",
      error: true,
      success: false,
    });
  }
};

export default updateProductController;
