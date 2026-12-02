import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/screens/HomeScreen";
import RecipeListScreen from "./src/screens/RecipeListScreen";
import RecipeDetailsScreen from "./src/screens/RecipeDetailsScreen";

const Stack = createNativeStackNavigator();

const navigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "React Native: BVC" }}
        />
      <Stack.Screen
          name="RecipeList"
          component={RecipeListScreen}
          options={{ title: "React Native: BVC" }}
        />
        <Stack.Screen
          name="RecipeDetails"
          component={RecipeDetailsScreen}
          options={{ title: "React Native: BVC" }}
        />
 
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default navigator;
