import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LikeMeal from "../components/LikeMeal";
import axios from "axios";
import EditMealPost from "./EditMealPost";
import RequestApi from "../api/RequestApi";

import PostMealCard from "./PostMealCard";


//show list of meals from api
function PostMealList() {

  const [meals, setMeals] = useState([]);


  useEffect(() => {
     function getMealOnLoad() {
      console.debug("getMealOnLoad=",getMealOnLoad)
      mealRes();
    }
    getMealOnLoad();
  }, []);

  async function mealRes(id) {
    let meals = await RequestApi.getMeals(id);
    setMeals(meals);
  }


  if (!meals) return <h1>Loading....</h1>


const deleteBtn = async (id) => {
  try{
    const deleteBtn = await axios.delete(`http://localhost:3002/meals/${id}`, {
      method:"DELETE"
    });
    setMeals(meals.filter(m => m.id !== id))
    console.log(deleteBtn)
    
  }catch(err){
    console.log(err.message)
  }
}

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
              <EditMealPost m={m} />
              <button className="btn btn-danger" onClick={() => deleteBtn(m.id)}>
                Delete
              </button>
            </div>
          </article>
        )) : <p>No meals found.</p>}
      </div>
    </div>
  );
}

export default PostMealList;
