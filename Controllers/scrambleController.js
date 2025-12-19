const Scramble = require("../Models/scrambleModel");

exports.getAllScrambles = async (req, res) => {
  try {
    const scrambles = await Scramble.find();

    res.status(200).json({
      status: "success",
      results: scrambles.length,
      data: {
        scrambles,
      },
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getOneScramble = async (req, res) => {
  try {
    const id = req.params.id;
    const scramble = await Scramble.findById(id);

    if (!scramble) {
      return res.status(404).json({
        status: "fail",
        message: "Invalid scramble ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        scramble,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createScramble = async (req, res) => {
  try {
    const scramble = await Scramble.create(req.body);

    res.status(201).json({
      status: "success",
      data: scramble,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateScramble = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedScramble = await Scramble.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedScramble) {
      return res.status(404).json({
        status: "fail",
        message: "Invalid scramble ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        scramble: updatedScramble,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteScramble = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedScramble = await Scramble.findByIdAndDelete(id);

    if (!deletedScramble) {
      return res.status(404).json({
        status: "fail",
        message: "Invalid scramble ID",
      });
    }

    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
