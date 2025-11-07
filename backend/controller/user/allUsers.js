import userModel from "../../models/userModel.js";

const allUsers = async (req, res) => {
  try {
    if (!req.isAdmin) {
      return res.status(403).json({
        message: "Access denied: Admins only",
        success: false,
        error: true,
      });
    }

    const users = await userModel
      .find({}, "-password -__v -createdAt -updatedAt")
      .lean();

    res.status(200).json({
      message: "All users fetched successfully",
      data: users,
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message || "Server error",
      error: true,
      success: false,
    });
  }
};

export default allUsers;
