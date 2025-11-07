import addToCartModel from "../../models/cartProduct.js";

const updateAddToCartProduct = async (req, res) => {
    try {
        const currentUserId = req.userId;
        const addToCartProductId = req.body?._id;
        const qty = req.body?.quantity;

        if (!addToCartProductId) {
            return res.status(400).json({
                message: "Cart product ID is required",
                success: false,
                error: true
            });
        }

        if (!qty || qty < 1 || isNaN(qty)) {
            return res.status(400).json({
                message: "Valid quantity is required",
                success: false,
                error: true
            });
        }

        const updateResult = await addToCartModel.findOneAndUpdate(
            { _id: addToCartProductId, userId: currentUserId },
            { quantity: qty },
            { new: true }
        );

        if (!updateResult) {
            return res.status(403).json({
                message: "Not authorized or item not found",
                success: false,
                error: true
            });
        }

        return res.json({
            message: "Product quantity updated",
            success: true,
            error: false,
            data: updateResult
        });

    } catch (err) {
        return res.status(500).json({
            message: err?.message || "Server error",
            success: false,
            error: true
        });
    }
};

export default updateAddToCartProduct;
