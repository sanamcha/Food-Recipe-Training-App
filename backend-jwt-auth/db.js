"use strict";
require("dotenv").config();
const { Pool } = require("pg");
const db = new Pool(process.env.NODE_ENV === "test"
  ? { database: "meal_db_test" }
  : process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 15000 }
    : { database: "meal_db", host: "localhost" });
db.on("error", err => console.error("Postgres connection error", err.code));
module.exports = db;
