const express = require("express");
const solveRouter = express.Router();
const solveController = require("../Controllers/solveController");

solveRouter
  .route("/")
  .get(solveController.getAllSolves)
  .post(solveController.createSolve);

solveRouter.route("/user/:userId").get(solveController.getSolvesByUserId);

solveRouter
  .route("/:id")
  .get(solveController.getOneSolve)
  .put(solveController.updateSolve)
  .delete(solveController.deleteSolve);

module.exports = solveRouter;
