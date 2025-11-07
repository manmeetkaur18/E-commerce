import userModel from "../../models/userModel.js";

async function userDetailsController(req, res) {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized: Missing user session",
                error: true,
                success: false
            });
        }

        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                error: true,
                success: false
            });
        }

        return res.status(200).json({
            data: user,
            error: false,
            success: true,
            message: "User details fetched successfully"
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message || "Server error",
            error: true,
            success: false
        });
    }
}

export default userDetailsController;
