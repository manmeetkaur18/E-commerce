import addToCartModel from "../../models/cartProduct.js";

const deleteAddToCartProduct = async (req, res) => {
    try {
        const currentUserId = req.userId;
        const addToCartProductId = req.body._id;

        if (!addToCartProductId) {
            return res.status(400).json({
                message: "Cart item ID is required",
                success: false,
                error: true,
            });
        }

        // Only delete if the item belongs to the logged-in user
        const deleteResult = await addToCartModel.deleteOne({
            _id: addToCartProductId,
            userId: currentUserId,
        });

        if (deleteResult.deletedCount === 0) {
            return res.status(403).json({
                message: "Not authorized or item not found",
                success: false,
                error: true,
            });
        }

        return res.json({
            message: "Product removed from cart",
            success: true,
            error: false,
            data: deleteResult,
        });

    } catch (err) {
        return res.status(500).json({
            message: err?.message || "Server error",
            success: false,
            error: true,
        });
    }
};

export default deleteAddToCartProduct;
