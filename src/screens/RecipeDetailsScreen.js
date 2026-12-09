
/* src/screens/RecipeDetailsScreen.js */

import React, { useEffect, useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useMealDB from "../hooks/useMealDB";

const BADGE_COLORS = {
  Italian: "#9B3B40",
  Asian: "#2563EB",
  Dessert: "#764694",
  Vegetarian: "#2E7D52",
  Chicken: "#9A5B25",
  Beef: "#9A5B25",
  Seafood: "#0E7490",
};

const RecipeDetailsScreen = ({ route }) => {
  const initialMeal = route?.params?.meal || null;
  const mealId = route?.params?.mealId || initialMeal?.idMeal;

  // Use the existing useMealDB hook
  const [
    meals,
    searchMeals,
    { loading, error },
  ] = useMealDB();

  const [checkedItems, setCheckedItems] = useState({});
  const [searchComplete, setSearchComplete] = useState(false);

  // Search for the complete recipe using its name
  useEffect(() => {
    if (initialMeal?.strInstructions) {
      setSearchComplete(true);
      return;
    }

    const mealName =
      initialMeal?.strMeal || route?.params?.mealName;

    const fetchMeal = async () => {
      if (mealName) {
        await searchMeals(mealName);
      }

      setSearchComplete(true);
    };

    fetchMeal();
  }, [
    initialMeal?.strMeal,
    initialMeal?.strInstructions,
    route?.params?.mealName,
  ]);

  // Find the selected recipe from the search results
  const meal = initialMeal?.strInstructions
    ? initialMeal
    : meals.find((item) => item.idMeal === mealId) ||
      meals.find((item) => item.strMeal === initialMeal?.strMeal) ||
      meals.find((item) => item.strMeal === route?.params?.mealName) ||
      null;

  // Extract ingredients and measurements
  const ingredients = useMemo(() => {
    if (!meal) return [];

    const list = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`]?.trim();
      const measure = meal[`strMeasure${i}`]?.trim();

      if (ingredient) {
        list.push(measure ? `${measure} ${ingredient}` : ingredient);
      }
    }

    return list;
  }, [meal]);

  // Separate recipe instructions into steps
  const instructionSteps = useMemo(() => {
    if (!meal?.strInstructions) return [];

    return meal.strInstructions
      .split(/\r?\n/)
      .map((step) =>
        step.replace(/^(\d+[\.\)]\s*|step\s*\d+:?\s*)/i, "").trim()
      )
      .filter((step) => step.length > 0);
  }, [meal]);

  // Check or uncheck ingredients
  const toggleIngredient = (index) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Loading screen
  if (loading || (!searchComplete && !meal)) {
    return (
      <View style={styles.centerBoxStyle}>
        <ActivityIndicator size="large" color="#FBBF24" />
        <Text style={styles.statusTextStyle}>
          Loading recipe details...
        </Text>
      </View>
    );
  }

  // Error screen
  if (error || !meal) {
    return (
      <View style={styles.centerBoxStyle}>
        <Ionicons
          name="alert-circle-outline"
          size={32}
          color="#F87171"
        />

        <Text style={styles.errorTextStyle}>
          {error || "Recipe details not found."}
        </Text>
      </View>
    );
  }

  const categoryLabel = meal.strCategory || "Recipe";
  const badgeColor = BADGE_COLORS[categoryLabel] || "#9A5B25";

  return (
    <ScrollView
      style={styles.containerStyle}
      contentContainerStyle={styles.scrollContentStyle}
    >
      {/* Recipe Image */}
      {meal.strMealThumb ? (
        <Image
          source={{ uri: meal.strMealThumb }}
          style={styles.heroImageStyle}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.heroPlaceholderStyle}>
          <Ionicons
            name="image-outline"
            size={54}
            color="#9CA3AF"
          />
        </View>
      )}

      <View style={styles.contentPaddingStyle}>
        {/* Category Badge */}
        <View
          style={[
            styles.badgeBoxStyle,
            { backgroundColor: badgeColor },
          ]}
        >
          <Text style={styles.badgeTextStyle}>
            {categoryLabel}
          </Text>
        </View>

        {/* Recipe Name */}
        <Text style={styles.titleStyle}>
          {meal.strMeal}
        </Text>

        {/* 3-Column Metadata Boxes */}
        <View style={styles.metaGridStyle}>
          <View style={styles.metaCardStyle}>
            <Ionicons
              name="globe-outline"
              size={20}
              color="#D1D5DB"
            />

            <Text style={styles.metaLabelStyle}>
              Cuisine
            </Text>

            <Text style={styles.metaValueStyle}>
              {meal.strArea || "Global"}
            </Text>
          </View>

          <View style={styles.metaCardStyle}>
            <Ionicons
              name="list-outline"
              size={20}
              color="#D1D5DB"
            />

            <Text style={styles.metaLabelStyle}>
              Items
            </Text>

            <Text style={styles.metaValueStyle}>
              {ingredients.length} ingr.
            </Text>
          </View>

          <View style={styles.metaCardStyle}>
            <Ionicons
              name="layers-outline"
              size={20}
              color="#D1D5DB"
            />

            <Text style={styles.metaLabelStyle}>
              Steps
            </Text>

            <Text style={styles.metaValueStyle}>
              {instructionSteps.length} steps
            </Text>
          </View>
        </View>

        <View style={styles.dividerStyle} />

        {/* Ingredients Section */}
        <Text style={styles.sectionHeadingStyle}>
          Ingredients
        </Text>

        <View style={styles.sectionListStyle}>
          {ingredients.map((item, index) => {
            const isChecked = !!checkedItems[index];

            return (
              <TouchableOpacity
                key={index}
                style={styles.ingredientRowStyle}
                activeOpacity={0.7}
                onPress={() => toggleIngredient(index)}
              >
                <Ionicons
                  name={
                    isChecked
                      ? "checkbox"
                      : "square-outline"
                  }
                  size={20}
                  color={
                    isChecked
                      ? "#FBBF24"
                      : "#6B7280"
                  }
                />

                <Text
                  style={[
                    styles.ingredientTextStyle,
                    isChecked &&
                      styles.ingredientCheckedStyle,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.dividerStyle} />

        {/* Instructions Section */}
        <Text style={styles.sectionHeadingStyle}>
          Instructions
        </Text>

        <View style={styles.sectionListStyle}>
          {instructionSteps.map((step, index) => (
            <View key={index} style={styles.stepRowStyle}>
              <View style={styles.stepBadgeStyle}>
                <Text style={styles.stepNumberStyle}>
                  {index + 1}
                </Text>
              </View>

              <Text style={styles.stepTextStyle}>
                {step}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    backgroundColor: "#1F242A",
  },

  scrollContentStyle: {
    paddingBottom: 36,
  },

  heroImageStyle: {
    width: "100%",
    height: 230,
    backgroundColor: "#3E4652",
  },

  heroPlaceholderStyle: {
    width: "100%",
    height: 230,
    backgroundColor: "#3E4652",
    justifyContent: "center",
    alignItems: "center",
  },

  contentPaddingStyle: {
    padding: 16,
  },

  badgeBoxStyle: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 10,
  },

  badgeTextStyle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },

  titleStyle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
    lineHeight: 30,
  },

  metaGridStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  metaCardStyle: {
    flex: 1,
    backgroundColor: "#2A3038",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#3A424D",
  },

  metaLabelStyle: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 6,
  },

  metaValueStyle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 2,
  },

  dividerStyle: {
    height: 1,
    backgroundColor: "#3A424D",
    marginVertical: 20,
  },

  sectionHeadingStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 14,
  },

  sectionListStyle: {
    gap: 12,
  },

  ingredientRowStyle: {
    flexDirection: "row",
    alignItems: "center",
  },

  ingredientTextStyle: {
    fontSize: 14,
    color: "#E5E7EB",
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },

  ingredientCheckedStyle: {
    textDecorationLine: "line-through",
    color: "#6B7280",
  },

  stepRowStyle: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 4,
  },

  stepBadgeStyle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#6B3E19",
    borderWidth: 1,
    borderColor: "#9A5B25",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },

  stepNumberStyle: {
    color: "#FBBF24",
    fontSize: 12,
    fontWeight: "bold",
  },

  stepTextStyle: {
    flex: 1,
    fontSize: 14,
    color: "#E5E7EB",
    lineHeight: 21,
  },

  centerBoxStyle: {
    flex: 1,
    backgroundColor: "#1F242A",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  statusTextStyle: {
    color: "#9CA3AF",
    fontSize: 14,
    marginTop: 10,
  },

  errorTextStyle: {
    color: "#F87171",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
});

export default RecipeDetailsScreen;
