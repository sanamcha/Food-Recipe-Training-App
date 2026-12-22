import React from "react";
import Meals from "../components/Meals";
import recipes from "../api/db";

export default function Home() {
  return <main className="shell"><h1>All recipes</h1><Meals meals={recipes}/></main>;
}
