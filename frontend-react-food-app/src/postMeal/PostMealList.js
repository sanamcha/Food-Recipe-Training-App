import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import LikeMeal from "../components/LikeMeal";
import UserContext from "../users/UserContext";
import EditMealPost from "./EditMealPost";
import RequestApi from "../api/RequestApi";

import PostMealCard from "./PostMealCard";


//show list of meals from api
function PostMealList() {

  const {currentUser} = useContext(UserContext);
  const [meals, setMeals] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    RequestApi.getMeals().then(setMeals).catch(() => setError("Could not load posts. Please refresh."));
  }, []);

  async function deleteBtn(id) {
    try {
      await RequestApi.request(`meals/${id}`, {}, "delete");
      setMeals(items => items.filter(m => m.id !== id));
    } catch {
      setError("Could not delete this meal.");
    }
  }

  if (error) return <p role="alert">{error}</p>;
  if (!meals) return <p>Loading posts…</p>;

  return (
    <div className="PostMealList container">
      <div className="col-sm-8 offset-sm-2">
        {meals.length ? meals.map(m => (
          <article key={m.id} className="mb-5">
            <PostMealCard {...m} />
            <div className="post-actions">
              <LikeMeal mealId={m.id} />
              <Link className="btn btn-info" to={`/meals/${m.id}/add`}>
                Add Reviews
              </Link>
              {currentUser && (currentUser.isAdmin || currentUser.username === m.username) && <>
              <EditMealPost m={m} onSave={meal => setMeals(items => items.map(item =>
                item.id === m.id ? {...item, ...meal} : item))} />
              <button className="btn btn-danger" onClick={() => deleteBtn(m.id)}>
                Delete
              </button></> }
            </div>
          </article>
        )) : <p>No meals found.</p>}
      </div>
    </div>
  );
}

export default PostMealList;
