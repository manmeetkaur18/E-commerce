const authToken = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({
        message: "Please login to access this resource",
        error: true,
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.TOKEN_SECRET_KEY);

    const user = await userModel.findById(decoded._id).select("_id role");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        error: true,
        success: false,
      });
    }

    req.userId = user._id.toString();
    req.isAdmin = user.role === "ADMIN";

    next();

  } catch (err) {
    return res.status(401).json({
      message: "Unauthorized token",
      error: true,
      success: false,
    });
  }
};

export default authToken;
