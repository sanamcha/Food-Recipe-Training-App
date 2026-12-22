import React, {useState, useEffect} from "react";

import { Route, Switch, BrowserRouter } from "react-router-dom";

import Navigation from "./routes/Navigation";
import Footer from "./components/Footer";
import Router from "./routes/Router";
import './App.css';
import RequestApi from "./api/RequestApi";
import UserContext from "./users/UserContext";
import useLocalStorage from "./hooks/useLocalStorage";
// import jwt from "jsonwebtoken";
import { jwtDecode } from "jwt-decode";


//storing token in local-storage
export const TOKEN_ID = "mealdata-token";

const App = () => {

  const [infoLoaded, setInfoLoaded] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [token, setToken] = useLocalStorage(TOKEN_ID);

  const [meals, setMeals] = useState([]);
  const [reviews, setReviews] = useState([]);
  useEffect(function loadUser(){
    let active = true;
    async function getCurrentUser(){
      if(token) {
        try{
          // let { username } = jwt.decode(token);
          const { username } = jwtDecode(token);
          RequestApi.token = token;
          let currentUser = await RequestApi.getCurrentUser(username);
          if (active) setCurrentUser(currentUser);
          
        } catch (err) {
          console.error("loadUser: problem loading....", err)
          if (active) setCurrentUser(null);
        }  
      }
      if (active) setInfoLoaded(true);
    }
    setInfoLoaded(false);
    getCurrentUser();
    return () => { active = false; };
  }, [token]);

//handle for logout
function logout(){
  RequestApi.token = null;
  setCurrentUser(null);
  setToken(null);
}

//handle signup
async function signup(signupData) {
  try {
    let token = await RequestApi.signup(signupData);
    setToken(token);
    return { success: true };
  } catch (errors) {
    console.error("signup failed", errors);
    return { success: false, errors };
  }
}

//handle for login
async function login(loginData) {
  try {
    let token = await RequestApi.login(loginData);
    setToken(token);
    return { success: true };
  } catch (errors) {
    console.error("login failed", errors);
    return { success: false, errors };
  }
}

useEffect(() => {
  async function getMealData() {
    let meals = await RequestApi.getMeals();
    setMeals(meals);
  }
  getMealData();
}, []);


useEffect(() => {
  async function getReviewById(id){
    let reviews = await RequestApi.getReviews(id);
    setReviews(reviews);
  }
  getReviewById();
}, []);



//handle for add more meals/recipe
async function add(addData) {
  try {
    let token = await RequestApi.add(addData);
    setToken(token);
    return { success: true };
  } catch (errors) {
    console.error("post meal failed", errors);
    return { success: false, errors };
  }
}

//to add review for meals
async function addReviews(addData) {
  try {
    let token = await RequestApi.addReview(addData);
    setToken(token);
    return { success: true };
  } catch (errors) {
    console.error("add review fail", errors);
    return { success: false, errors };
  }
}
async function setMealLike(id, liked) {
  const username = currentUser.username;
  const result = await RequestApi.setMealLike(id, liked);
  setCurrentUser(user => {
    if (user?.username !== username) return user;
    const likes = new Set(user.likes);
    if (result.liked) likes.add(result.mealId);
    else likes.delete(result.mealId);
    return { ...user, likes: [...likes] };
  });
}

if(!infoLoaded) return <h1>Loading.......</h1>
    return (
 
      <BrowserRouter>
        
        <UserContext.Provider
            value={{ currentUser, setCurrentUser, setMealLike }} >
        <div className="App">
        <Navigation logout={logout} />
        <Router login={login} signup={signup} meals={meals} setMeals={setMeals} add={add} reviews={reviews} addReviews={addReviews} />
      </div>

      </UserContext.Provider>
    
      <Footer />
    </BrowserRouter>

  );
}

export default App;
