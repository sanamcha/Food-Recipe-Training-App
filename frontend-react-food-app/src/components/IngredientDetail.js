import React from "react";

export default function IngredientDetail({ ingredient }) {
  return (
    <div>
      <img src={ingredient.image} alt="" />
      <div><strong>{ingredient.name}</strong></div>
      {ingredient.measure}
    </div>
  );
}
