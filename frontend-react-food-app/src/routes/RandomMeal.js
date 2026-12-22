import React, {useEffect, useState}from "react";
import Meals from "../components/Meals";
import LoadingSpinner from "../common/LoadingSpinner";
import {isEmpty} from "../common/Helper.js";
import { getRandomMeals } from "../api/MealdbApi";

const RandomMeal = () => {
    // const [ meals, setMeals ] = useState([]);
    // useEffect(() => {
    //    result();
    // }, []) 

    // const result = async () => {
    //     const meals = await getRandomMeals();
    //     console.log(getRandomMeals());
    //     setMeals(meals);
   
    // }

    const [meals, setMeals] = useState([]);

    useEffect(() => {
        getRandomMeals((meal) => {
            setMeals(prev => [...prev, meal]);
        });
    }, []);

    
            
    
    return (
        <div>
            <h4 className="randomMeals">Recipe inspiration</h4>
            { isEmpty(meals) ? (
                <LoadingSpinner />
            ) : (
            <div className="container">
                <Meals meals={meals} />
            </div>
            )}
        </div>
    );

}
export default RandomMeal;

