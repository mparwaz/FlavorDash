import React from "react";
import { StyleSheet, Text, View } from "react-native";

const RecipeDetailsScreen = () => {
  return (
    <View style={styles.containerStyle}>
      <Text style={styles.textStyle}>React Native Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    padding: 10,
  },

  textStyle: {
    fontSize: 30,
  },
});

export default RecipeDetailsScreen;
