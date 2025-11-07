async function userLogout(req, res) {
    try {
        // Clear cookie named "token"
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // send only over HTTPS in prod
            sameSite: "strict",
        });

        return res.status(200).json({
            message: "Logged out successfully",
            error: false,
            success: true,
            data: []
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message || "Server error",
            error: true,
            success: false,
        });
    }
}

export default userLogout;
