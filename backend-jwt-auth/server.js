"use strict";
const { PORT } = require("./config");
const app = require("./app");
const db = require("./db");
const fs = require("fs");

async function initialize() {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(31705582)");
    const result = await client.query("SELECT to_regclass('public.meals') AS existing");
    if (!result.rows[0].existing) {
      await client.query(fs.readFileSync(__dirname + "/mealdb-schema.sql", "utf8"));
      await client.query(fs.readFileSync(__dirname + "/recipes.sql", "utf8"));
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function start() {
  if (process.env.INIT_RECIPES === "true") await initialize();
  app.listen(PORT, "0.0.0.0", () => console.log("Listening on port", PORT));
}
start().catch(error => {
  console.error("Database initialization failed", error.code);
  process.exit(1);
});
