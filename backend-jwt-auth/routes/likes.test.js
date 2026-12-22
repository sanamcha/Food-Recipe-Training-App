"use strict";

// Run against an isolated session with temporary tables only.
jest.mock("../db", () => {
  const { Client } = require("pg");
  return new Client({ host: "localhost", database: "meal_db" });
});
const db = require("../db");
const request = require("supertest");
const app = require("../app");
const { createToken } = require("../helpers/tokens");

beforeAll(async () => {
  await db.connect();
  await db.query(`
    SET search_path TO pg_temp;
    CREATE TEMP TABLE users (username text PRIMARY KEY, first_name text,
      last_name text, email text, is_admin boolean DEFAULT false);
    CREATE TEMP TABLE meals (id integer PRIMARY KEY);
    CREATE TEMP TABLE likes (username text REFERENCES users, meal_id integer REFERENCES meals,
      PRIMARY KEY (username, meal_id));
    INSERT INTO users (username) VALUES ('alice'), ('bob');
    INSERT INTO meals VALUES (42);
  `);
});
afterAll(() => db.end());

function auth(username) {
  return "Bearer " + createToken({ username, isAdmin: false });
}

test("likes persist per account and repeated clicks are idempotent", async () => {
  for (const username of ["alice", "alice", "bob"]) {
    await request(app).put("/meals/like/42").set("Authorization", auth(username))
      .send({ username: "bob" }).expect(200, { mealId: 42, liked: true });
    const res = await request(app).get("/users/" + username).set("Authorization", auth(username));
    expect(res.body.user.likes).toEqual([42]);
  }
  for (let i = 0; i < 2; i++) {
    await request(app).put("/meals/unlike/42").set("Authorization", auth("alice"))
      .expect(200, { mealId: 42, liked: false });
  }
  const result = await db.query("SELECT username, meal_id FROM pg_temp.likes");
  expect(result.rows).toEqual([{ username: "bob", meal_id: 42 }]);
});

test("rejects anonymous requests, bad IDs and missing meals", async () => {
  await request(app).put("/meals/like/42").expect(401);
  await request(app).put("/meals/unlike/42").expect(401);
  await request(app).put("/meals/like/bad").set("Authorization", auth("alice")).expect(400);
  await request(app).put("/meals/like/43").set("Authorization", auth("alice")).expect(404);
});
