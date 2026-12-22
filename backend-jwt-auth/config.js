"use strict";
require("dotenv").config();
const PORT = Number(process.env.PORT || 3000);
const production = process.env.NODE_ENV === "production";
const SECRET_KEY = process.env.SECRET_KEY || (!production && require("crypto").randomBytes(32).toString("hex"));
if (!SECRET_KEY || (production && !process.env.DATABASE_URL)) {
  throw new Error("Configure SECRET_KEY and DATABASE_URL in the service environment.");
}
const BCRYPT_WORK_FACTOR = process.env.NODE_ENV === "test" ? 1 : 12;
module.exports = { PORT, SECRET_KEY, BCRYPT_WORK_FACTOR };
