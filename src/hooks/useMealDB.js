// src/hooks/useMeals.js
import { useState } from "react";
import mealdb from "../apis/TheMealDBAPI";

const useMealDB = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMeals = async (name = "") => {
    setLoading(true);
    setError(null);
    try {
      const response = await mealdb.get("/search.php", {
        params: { s: name },
      });
      setMeals(response.data.meals ?? []);
    } catch (e) {
      setError(e.message);
      console.error("API error:", e);
    } finally {
      setLoading(false);
    }
  };

  const filterMeals = async (category) => {
    setLoading(true);
    setError(null);
    try {
      // In TheMealDB, "Italian" is an Area (a=Italian), while Dessert/Vegetarian are Categories
      const isArea = category.toLowerCase() === "italian";
      const response = await mealdb.get("/filter.php", {
        params: isArea ? { a: category } : { c: category },
      });
      const results = (response.data.meals ?? []).map((item) => ({
        ...item,
        strCategory: category,
      }));
      setMeals(results);
    } catch (e) {
      setError(e.message);
      console.error("API error:", e);
    } finally {
      setLoading(false);
    }
  };

  return [meals, searchMeals, { loading, error, filterMeals }];
};

export default useMealDB;
