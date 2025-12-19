const Solve = require("../Models/solveModel");

exports.getAllSolves = async (req, res) => {
  try {
    const solves = await Solve.find();

    res.status(200).json({
      status: "success",
      results: solves.length,
      data: {
        solves,
      },
    });
  } catch (err) {
    res.status(500).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getOneSolve = async (req, res) => {
  try {
    const id = req.params.id;
    const solve = await Solve.findById(id);

    if (!solve) {
      return res.status(404).json({
        status: "fail",
        message: "Invalid solve ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        solve,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createSolve = async (req, res) => {
  try {
    const solve = await Solve.create(req.body);

    res.status(201).json({
      status: "success",
      data: solve,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateSolve = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedSolve = await Solve.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedSolve) {
      return res.status(404).json({
        status: "fail",
        message: "Invalid solve ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        solve: updatedSolve,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteSolve = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedSolve = await Solve.findByIdAndDelete(id);

    if (!deletedSolve) {
      return res.status(404).json({
        status: "fail",
        message: "Invalid solve ID",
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

exports.getSolvesByUserId = async (req, res) => {
  try {
    const userId = req.params.userId;
    const solves = await Solve.find({ userId });

    res.status(200).json({
      status: "success",
      results: solves.length,
      data: {
        solves,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};
