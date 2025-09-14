import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  categories: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const CategoryTabs: React.FC<Props> = ({ categories, activeTab, setActiveTab }) => (
  <View style={styles.categoryTabs}>
    {categories.map((cat) => (
      <TouchableOpacity
        key={cat}
        style={[styles.categoryTab, activeTab === cat && styles.categoryTabActive]}
        onPress={() => setActiveTab(cat)}
      >
        <Text style={[styles.categoryText, activeTab === cat && { fontWeight: "bold" }]}>{cat}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

export default CategoryTabs;

const styles = StyleSheet.create({
  categoryTabs: {
    flexDirection: "row",
    marginBottom: 10,
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 30,
    width: "100%",
    paddingHorizontal: 3,
    paddingVertical: 4,
    borderColor: "#ece0d8",
    justifyContent: "space-around",
  },
  categoryTab: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    width: "30%",
    alignItems: "center",
  },
  categoryTabActive: {
    backgroundColor: "#fff",
    borderColor: "#ece0d8",
    borderWidth: 1,
  },
  categoryText: { color: "#333", fontSize: 12 },
});
