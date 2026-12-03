// hooks/useMeals.js
import { useState, useEffect } from "react";
import mealdb from "../api/MealDB";

const useMeals = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    searchMeals("chicken");
  }, []);

  const searchMeals = async (name) => {
    setLoading(true);
    setError(null);
    try {
      const response = await mealdb.get("/search.php", {
        params: { s: name },
      });

      // meals is null (not []) when nothing matches
      setMeals(response.data.meals ?? []);
    } catch (e) {
      setError(e.message);
      console.error("API error:", e);
    } finally {
      setLoading(false);
    }
  };

  return [meals, searchMeals, { loading, error }];
};

export default useMeals;