import addToCartModel from "../../models/cartProduct.js";

const countAddToCartProduct = async (req, res) => {
    try {
        const userId = req.userId;

        const count = await addToCartModel.countDocuments({ userId });

        return res.json({
            data: { count },
            message: "ok",
            success: true,
            error: false,
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || "Error counting cart items",
            success: false,
            error: true,
        });
    }
};

export default countAddToCartProduct;
