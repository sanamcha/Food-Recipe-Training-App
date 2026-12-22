import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Ingredients from "../components/Ingredients";
import { isEmpty } from "../common/Helper";
import ReactPlayer from "react-player/youtube";
import LoadingSpinner from "../common/LoadingSpinner";
import { getIngredientImage, getMealDetails } from "../api/MealdbApi";


const MealId = () => {
    const [ meal, setMeal ] = useState({});
    const [ ingredients, setIngredients ] = useState([]);
    let { id } = useParams();

    useEffect(() => {
        let active = true;
        getMealDetails(id).then(({ meals }) => {
            if (!active || !meals?.[0]) return;
            const recipe = meals[0];
            setMeal(recipe);
            const items = [];
            for (let i = 1; i <= 20; i++) {
                const name = recipe[`strIngredient${i}`]?.trim();
                if (name) items.push({
                    name,
                    measure: recipe[`strMeasure${i}`],
                    image: getIngredientImage(name)
                });
            }
            setIngredients(items);
        });
        return () => { active = false; };
    }, [id]);

    return (
        <div className= "container">
            <div className="row">
                {!isEmpty(meal) ? (
                    <div className="col s12" >
                        <h4 className="center-align">{meal.strMeal}</h4>
                        <img
                        src={meal.strMealThumb} 
                             alt={`${meal.strMeal} meal`} />
                    </div>
                ) : (
                    <LoadingSpinner />
                )} 
            </div>
            <div className="row">
                <div className="col s12">
                    <h4 className="center-align"> Ingredients </h4>
                    <div className="center-align">
                        <Ingredients ingredients={ ingredients } />
                    </div>
                </div>
            </div>
            <div className="row center-align">
                <div className="col s12">
                    <h4> Instructions </h4>
                    <p> {meal.strInstructions} </p>
                </div>
            </div>
            {meal.strYoutube && (
                <div className="row center-align">
                    <div className="col s12">
                        <h4>Training Video</h4>
                        <div className="player-wrapper">
                            <ReactPlayer 
                                className = "react-player"
                                url = { meal.strYoutube }
                                width="100%"
                                height="400px"
                                pip={true}
                                stopOnUnmount={false}
                            />
                        </div>
                    </div>
                    
                </div>
                
            )}
            {/* <Link to="/reviews"><button className="btn btn-primary">Add Reviews....</button></Link> */}
        </div>
    )
}

export default MealId;