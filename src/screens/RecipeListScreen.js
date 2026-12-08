// src/screens/RecipeListScreen.js
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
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

const RecipeListScreen = ({ route, navigation }) => {
  const initialQuery = route?.params?.searchQuery || "";
  const initialCategory = route?.params?.category || "";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const [meals, searchMeals, { loading, error, filterMeals }] = useMealDB();

  useEffect(() => {
    if (selectedCategory) {
      if (selectedCategory.toLowerCase() === "asian") {
        // TheMealDB doesn't have an "Asian" category, so search "Chicken" or "Curry"
        searchMeals("Chicken");
      } else {
        filterMeals(selectedCategory);
      }
    } else {
      searchMeals(initialQuery || "");
    }
  }, [initialQuery, selectedCategory]);

  const headingText = initialQuery
    ? `Results for '${initialQuery}'`
    : selectedCategory
      ? `${selectedCategory} Recipes`
      : "All Recipes";

  const renderRecipeItem = ({ item }) => {
    const categoryLabel = item.strCategory || selectedCategory || "Recipe";
    const badgeColor = BADGE_COLORS[categoryLabel] || "#3E4652";

    return (
      <TouchableOpacity
        style={styles.cardStyle}
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate("RecipeDetails", {
            meal: item,
            mealId: item.idMeal,
          })
        }
      >
        {item.strMealThumb ? (
          <Image
            source={{ uri: item.strMealThumb }}
            style={styles.thumbImageStyle}
          />
        ) : (
          <View style={styles.thumbBoxStyle}>
            <Ionicons name="image-outline" size={28} color="#9CA3AF" />
          </View>
        )}

        <View style={styles.cardBodyStyle}>
          <View style={[styles.badgeBoxStyle, { backgroundColor: badgeColor }]}>
            <Text style={styles.badgeTextStyle}>{categoryLabel}</Text>
          </View>

          <Text style={styles.recipeTitleStyle} numberOfLines={2}>
            {item.strMeal}
          </Text>

          {item.strArea ? (
            <View style={styles.metaRowStyle}>
              <Ionicons name="globe-outline" size={14} color="#9CA3AF" />
              <Text style={styles.metaTextStyle}>{item.strArea} Cuisine</Text>
            </View>
          ) : null}

          <View style={styles.metaRowStyle}>
            <Ionicons name="restaurant-outline" size={14} color="#FBBF24" />
            <Text style={styles.metaTextStyle}>Tap for full recipe</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.containerStyle}>
      <Text style={styles.headingStyle}>{headingText}</Text>

      {selectedCategory ? (
        <TouchableOpacity
          style={styles.filterChipStyle}
          activeOpacity={0.8}
          onPress={() => setSelectedCategory("")}
        >
          <Text style={styles.filterChipTextStyle}>
            Filter: {selectedCategory} (Tap to clear)
          </Text>
        </TouchableOpacity>
      ) : null}

      {loading ? (
        <View style={styles.centerBoxStyle}>
          <ActivityIndicator size="large" color="#FBBF24" />
          <Text style={styles.statusTextStyle}>Loading recipes...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerBoxStyle}>
          <Ionicons name="alert-circle-outline" size={32} color="#F87171" />
          <Text style={styles.errorTextStyle}>Error: {error}</Text>
        </View>
      ) : (
        <>
          <Text style={styles.countTextStyle}>
            {meals.length === 1
              ? "1 recipe found"
              : `${meals.length} recipes found`}
          </Text>

          <FlatList
            data={meals}
            keyExtractor={(item) => item.idMeal}
            renderItem={renderRecipeItem}
            contentContainerStyle={styles.listContentStyle}
            ListEmptyComponent={
              <View style={styles.centerBoxStyle}>
                <Text style={styles.statusTextStyle}>
                  No matching recipes found.
                </Text>
              </View>
            }
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    backgroundColor: "#1F242A",
    padding: 16,
  },
  headingStyle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  filterChipStyle: {
    alignSelf: "flex-start",
    backgroundColor: "#3E4652",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 8,
  },
  filterChipTextStyle: {
    color: "#F3F4F6",
    fontSize: 12,
    fontWeight: "600",
  },
  countTextStyle: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 12,
  },
  listContentStyle: {
    paddingBottom: 20,
  },
  cardStyle: {
    flexDirection: "row",
    backgroundColor: "#2A3038",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#3A424D",
  },
  thumbImageStyle: {
    width: 72,
    height: 72,
    borderRadius: 6,
    marginRight: 12,
  },
  thumbBoxStyle: {
    width: 72,
    height: 72,
    borderRadius: 6,
    backgroundColor: "#3E4652",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardBodyStyle: {
    flex: 1,
  },
  badgeBoxStyle: {
    alignSelf: "flex-start",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  badgeTextStyle: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  recipeTitleStyle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  metaRowStyle: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  metaTextStyle: {
    fontSize: 12,
    color: "#D1D5DB",
    marginLeft: 5,
  },
  centerBoxStyle: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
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

export default RecipeListScreen;
