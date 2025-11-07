import userModel from "../../models/userModel.js";

export default async function allUsers(req, res) {
    try {

        // Require admin only (adjust if your field differs)
        if (!req.isAdmin) {
            return res.status(403).json({
                message: "Access denied",
                success: false,
                error: true
            });
        }

        const allUsers = await userModel
            .find({}, "-password -__v -createdAt -updatedAt")
            .lean();

        res.json({
            message: "All Users",
            data: allUsers,
            success: true,
            error: false
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || err,
            error: true,
            success: false
        });
    }
}
