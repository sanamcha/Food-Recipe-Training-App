"use strict";


const express = require("express");
const cors = require("cors");

const { NotFoundError } = require("./expressError");

const { authenticateJWT } = require("./middleware/auth");
const authRoutes = require("./routes/auth");
const mealsRoutes = require("./routes/meals");
const categoriesRoutes = require("./routes/categories");
const usersRoutes = require("./routes/users");
const reviewsRoutes = require("./routes/reviews");

const morgan = require("morgan");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3001" }));
app.get("/health", (req, res) => res.json({status: "OK"}));
app.use(express.json());
app.use(morgan("tiny"));
app.use(authenticateJWT);

app.use("/auth", authRoutes);
app.use("/meals", mealsRoutes);
app.use("/users", usersRoutes);
app.use("/categories", categoriesRoutes);
app.use("/reviews", reviewsRoutes);



// Handle 404 errors 
app.use(function (req, res, next) {
  return next(new NotFoundError());
});

// Generic error handler
app.use(function (err, req, res, next) {
  if (process.env.NODE_ENV !== "test") console.error(err.stack);
  const status = err.status || 500;
  const message = status >= 500 ? "Server error" : err.message;

  return res.status(status).json({
    error: { message, status },
  });
});

module.exports = app;
