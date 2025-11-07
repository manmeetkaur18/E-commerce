import uploadProductPermission from "../../helpers/permission.js";
import productModel from "../../models/productModel.js";

const UploadProductController = async (req, res) => {
  try {
    const sessionUserId = req.userId;

    if (!uploadProductPermission(sessionUserId)) {
      throw new Error("Permission denied");
    }

    const newProduct = new productModel(req.body);
    const savedProduct = await newProduct.save();

    return res.status(201).json({
      message: "Product uploaded successfully",
      error: false,
      success: true,
      data: savedProduct,
    });

  } catch (err) {
    return res.status(400).json({
      message: err.message || "Something went wrong",
      error: true,
      success: false,
    });
  }
};

export default UploadProductController;
