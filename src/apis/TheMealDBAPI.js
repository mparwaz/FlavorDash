// api/MealDB.js
import axios from "axios";

export default axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1",
  timeout: 10000,
});

export default client;
