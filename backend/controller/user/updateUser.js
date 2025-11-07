import userModel from "../../models/userModel.js";

async function updateUser(req, res) {
    try {
        const sessionUserId = req.userId;
        const { userId, email, name, role } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: "UserId is required",
                success: false, error: true
            });
        }

        const sessionUser = await userModel.findById(sessionUserId);

        if (!sessionUser) {
            return res.status(401).json({
                message: "Invalid session user",
                success: false, error: true
            });
        }

        const payload = {
            ...(email && { email }),
            ...(name && { name }),
        };

        // Only admin can change roles
        if (role && sessionUser.role === "admin") {
            payload.role = role;
        } else if (role) {
            return res.status(403).json({
                message: "Permission denied to update role",
                success: false, error: true
            });
        }

        // Non-admin can't update others
        if (sessionUser.role !== "admin" && userId !== sessionUserId.toString()) {
            return res.status(403).json({
                message: "You are not allowed to update another user",
                success: false, error: true
            });
        }

        const updatedUser = await userModel.findByIdAndUpdate(userId, payload, { new: true });

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found",
                success: false, error: true
            });
        }

        return res.json({
            data: updatedUser,
            message: "User Updated Successfully",
            success: true, error: false
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message || "Server error",
            success: false, error: true
        });
    }
}

export default updateUser;
