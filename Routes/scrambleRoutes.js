const express = require("express");
const scrambleRouter = express.Router();
const scrambleController = require("../Controllers/scrambleController");
const authMiddleware = require("../Controllers/authMiddleware");

scrambleRouter
  .route("/")
  .get(scrambleController.getAllScrambles)
  .post(authMiddleware.checkAdmin, scrambleController.createScramble);

scrambleRouter
  .route("/:id")
  .get(scrambleController.getOneScramble)
  .put(authMiddleware.checkAdmin, scrambleController.updateScramble)
  .delete(authMiddleware.checkAdmin, scrambleController.deleteScramble);

module.exports = scrambleRouter;
