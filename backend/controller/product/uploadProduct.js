import uploadProductPermission from "../../helpers/permission.js";
import productModel from "../../models/productModel.js";

const UploadProductController = async (req, res) => {
  try {
    const userId = req.userId;

    if (!uploadProductPermission(userId)) {
      return res.status(403).json({
        message: "Permission denied",
        success: false,
        error: true,
      });
    }

    const product = new productModel(req.body);
    const savedProduct = await product.save();

    res.status(201).json({
      message: "Product uploaded successfully",
      data: savedProduct,
      success: true,
      error: false,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Internal Server Error",
      success: false,
      error: true,
    });
  }
};

export default UploadProductController;
