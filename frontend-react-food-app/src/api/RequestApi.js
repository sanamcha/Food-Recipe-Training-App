import axios from "axios";

const BASE_URL = process.env.REACT_APP_BASE_URL || "http://localhost:3000";
// const BASE_URL = "http://localhost:3001";



//create api get token
class RequestApi {
    static token;
  
    static async request(endpoint, data = {}, method = "get") {
      // console.debug("API Call:", endpoint, data, method);
      
      const url = `${BASE_URL}/${endpoint}`;
      const headers = { Authorization: `Bearer ${RequestApi.token}` };
      const params = (method === "get")
          ? data
          : {};
  
      try {
        return (await axios({ url, method, data, params, headers })).data;
      } catch (err) {
        
        let message = err.response?.data?.error?.message || err.message;
        throw Array.isArray(message) ? message : [message];
      }
    }
  
    // Individual API routes
  
  //added here to get current-user by username
  static async getCurrentUser(username){
    let res = await this.request(`users/${encodeURIComponent(username)}`);
    return res.user;
  }
  
  
  //to get token for login 
  static async login(data){
    let res = await this.request(`auth/token`, data, "post");
    return res.token;
  }
  
  
  //added for sign up
  static async signup(data){
    let res = await this.request(`auth/register`, data, "post");
    return res.token;
  }
  
  static async add(data) {
    return this.request("meals", data, "post");
  }

  static async getCategories() {
    return (await this.request("categories")).categories;
  }

  static async getCategory(id) {
    return (await this.request(`categories/${id}`)).category;
  }

  static async getMeals() {
    return (await this.request("meals")).meals;
  }

  static async getMealById(id) {
    return this.request(`meals/${id}`);
  }

  static async getReviews(meal_id) {
    return (await this.request("reviews", {meal_id})).reviews;
  }

  static async getReviewsByMealId(id) {
    return this.request(`reviews/${id}`);
  }

  static async addReview({meal_id, review}) {
    return this.request(`meals/${meal_id}/reviews`, {review}, "post");
  }

  static async setMealLike(id, liked) {
    return this.request(`meals/${liked ? "like" : "unlike"}/${id}`, {}, "put");
  }
}

export default RequestApi;
