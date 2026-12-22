import React from "react";
import { Link } from "react-router-dom";

export default function MealDetail({ meal }) {
  return (
    <Link className="recipe" to={'/meal/' + meal.idMeal}>
      <div className="photo">
        <img loading="lazy" src={meal.strMealThumb} alt=""/>
        {meal.strCategory && <span>{meal.strCategory}</span>}
      </div>
      <h3>{meal.strMeal}</h3>
      <small>{[meal.strArea, meal.strTags?.split(',').join(' · ')].filter(Boolean).join(' · ')}</small>
    </Link>
  );
}
