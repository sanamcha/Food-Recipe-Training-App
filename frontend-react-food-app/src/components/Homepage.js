import React, { useContext, useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import UserContext from "../users/UserContext";
import { SearchIcon } from "../routes/Navigation";
import recipes from "../api/db";
import Meals from "./Meals";

const featured = [recipes[6], recipes[4], recipes[8]];
const picks = [recipes[2], recipes[8], recipes[0], recipes[3]];

export default function Homepage() {
  const { currentUser } = useContext(UserContext);
  const history = useHistory();
  const location = useLocation();
  const [index, setIndex] = useState(0);
  const meal = featured[index];

  function search(event) {
    event.preventDefault();
    const query = event.target.elements.query.value.trim();
    if (query) history.push('/search/q=' + encodeURIComponent(query));
  }

  return (
    <main className="shell">
      <section className="hero" aria-label="Featured recipes">
        <img className="cover" alt="" src={meal.strMealThumb} />
        <div className="intro">
          <div className="eyebrow">{currentUser ? 'Welcome back, ' + (currentUser.firstName || currentUser.username) : 'Best Chef Training Center'}</div>
          <h1>Find your next<br/><em>favorite recipe.</em></h1>
          <p>Learn to cook with step-by-step recipes and videos.</p>
          <form role="search" onSubmit={search}>
            <SearchIcon />
            <input id="search" name="query" type="search" autoFocus={location.hash === "#search"} aria-label="Search recipes" placeholder="Find a dish..." required />
            <button className="btn btn-primary">Search</button>
          </form>
        </div>
        <div className="slides">
          <Link aria-live="polite" to={'/meal/' + meal.idMeal}>{meal.strMeal} ↗</Link>
          <button aria-label="Previous recipe" onClick={() => setIndex((index + featured.length - 1) % featured.length)}>←</button>
          <button aria-label="Next recipe" onClick={() => setIndex((index + 1) % featured.length)}>→</button>
        </div>
      </section>
      <div className="section-title">
        <h2>Chef’s picks</h2>
        <Link to="/home">View all recipes <span aria-hidden="true">→</span></Link>
      </div>
      <Meals meals={picks}/>
    </main>
  );
}
