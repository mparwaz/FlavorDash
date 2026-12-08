import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";

const QUICK_CATEGORIES = [
  { label: "Italian", icon: "pizza", color: "#5C2629", border: "#9B3B40" },
  { label: "Asian", icon: "noodles", color: "#5C3D1E", border: "#9C662E" },
  { label: "Dessert", icon: "cupcake", color: "#432854", border: "#764694" },
  { label: "Vegetarian", icon: "carrot", color: "#214A34", border: "#367D57" },
];

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    navigation.navigate("RecipeList", {
      searchQuery: searchQuery.trim(),
    });
  };

  const handleCategoryPress = (category) => {
    navigation.navigate("RecipeList", {
      category,
      searchQuery: searchQuery.trim(),
    });
  };

  return (
    <View style={styles.containerStyle}>
      <View style={styles.headerCardStyle}>
        <View style={styles.chefBadgeStyle}>
          <MaterialCommunityIcons name="chef-hat" size={32} color="#CBD5E1" />
        </View>
        <Text style={styles.titleStyle}>FlavorDash</Text>
        <Text style={styles.subtitleStyle}>Your Daily Dose of Delicious</Text>
      </View>

      <View style={styles.searchRowStyle}>
        <Ionicons
          name="search"
          size={18}
          color="#9CA3AF"
          style={styles.searchIconStyle}
        />
        <TextInput
          style={styles.searchInputStyle}
          placeholder="Search recipes..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity
          style={styles.searchButtonStyle}
          activeOpacity={0.8}
          onPress={handleSearch}
        >
          <Text style={styles.searchButtonTextStyle}>Go</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitleStyle}>Quick Categories</Text>

      <View style={styles.categoriesGridStyle}>
        {QUICK_CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={[
              styles.categoryButtonStyle,
              { backgroundColor: item.color, borderColor: item.border },
            ]}
            activeOpacity={0.8}
            onPress={() => handleCategoryPress(item.label)}
          >
            <MaterialCommunityIcons
              name={item.icon}
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.categoryButtonTextStyle}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    backgroundColor: "#1F242A",
    padding: 20,
    justifyContent: "center",
  },
  headerCardStyle: {
    backgroundColor: "#7C4A21",
    borderWidth: 1,
    borderColor: "#A66530",
    borderRadius: 10,
    paddingVertical: 26,
    paddingHorizontal: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  chefBadgeStyle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#3A424D",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  titleStyle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  subtitleStyle: {
    fontSize: 13,
    color: "#E5E7EB",
    marginTop: 4,
  },
  searchRowStyle: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2A3038",
    borderWidth: 1,
    borderColor: "#3E4652",
    borderRadius: 8,
    paddingLeft: 12,
    marginBottom: 22,
  },
  searchIconStyle: {
    marginRight: 8,
  },
  searchInputStyle: {
    flex: 1,
    fontSize: 14,
    color: "#FFFFFF",
    paddingVertical: 10,
  },
  searchButtonStyle: {
    backgroundColor: "#3E4652",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
  },
  searchButtonTextStyle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  sectionTitleStyle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#F3F4F6",
    marginBottom: 12,
  },
  categoriesGridStyle: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryButtonStyle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "48%",
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryButtonTextStyle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },
});

export default HomeScreen;
