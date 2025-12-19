const express = require("express");
const cors = require("cors");
const authRouter = require("./Routes/authRoutes");
const solveRouter = require("./Routes/solveRoutes");
const scrambleRouter = require("./Routes/scrambleRoutes");

const app = express();

app.use(
  cors({
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/solves", solveRouter);
app.use("/api/v1/scrambles", scrambleRouter);

module.exports = app;
