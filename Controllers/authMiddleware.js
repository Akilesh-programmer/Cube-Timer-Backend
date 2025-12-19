const User = require("../Models/userModel");

exports.checkAdmin = async (req, res, next) => {
  try {
    const userId = req.body.userId || req.query.userId;

    if (!userId) {
      return res.status(401).json({
        status: "fail",
        message: "User ID is required",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "Access denied. Admin only.",
      });
    }

    next();
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
