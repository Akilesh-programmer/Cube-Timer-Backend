const mongoose = require("mongoose");

const scrambleSchema = new mongoose.Schema({
  scramble: {
    type: String,
    required: [true, "Scramble is required"],
  },
});

const Scramble = mongoose.model("Scramble", scrambleSchema);

module.exports = Scramble;
