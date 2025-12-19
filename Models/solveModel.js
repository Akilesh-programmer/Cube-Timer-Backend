const mongoose = require("mongoose");

const solveSchema = new mongoose.Schema({
  time: {
    type: String,
    required: [true, "Time is required"],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User ID is required"],
  },
});

const Solve = mongoose.model("Solve", solveSchema);

module.exports = Solve;
