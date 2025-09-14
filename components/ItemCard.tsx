import React from "react";
import { View, Image, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Item, BookmarkState } from "./types";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

interface Props {
  item: Item;
  bookmarked: BookmarkState;
  toggleBookmark: (id: string) => void;
}

const ItemCard: React.FC<Props> = ({ item, bookmarked, toggleBookmark }) => (
  <View style={{ flexDirection: "column", alignItems: "center", marginBottom: 12 }}>
    <View style={[styles.itemCard, { width: CARD_WIDTH }]}>
      <Image source={{ uri: item.image }} style={styles.itemImg} />
      <TouchableOpacity style={styles.bookmarkTopRight} onPress={() => toggleBookmark(item.id)}>
        <Ionicons name="bookmark" size={22} color={bookmarked[item.id] ? "#555" : "#d1d5db"} />
      </TouchableOpacity>
      <View style={styles.typeTagWrapper}>
        <View style={styles.typePill}>
          <Ionicons name="shirt-outline" size={14} color="#333" />
        </View>
        <View style={styles.typePill}>
          <Text style={{ fontSize: 12, color: "#333" }}>{item.type}</Text>
        </View>
      </View>
    </View>
    <Text style={styles.itemName}>{item.name}</Text>
  </View>
);

export default ItemCard;

const styles = StyleSheet.create({
  itemCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 3,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  itemImg: { width: "100%", height: 220, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  bookmarkTopRight: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  typeTagWrapper: { position: "absolute", bottom: 12, left: 12, flexDirection: "row", alignItems: "center" },
  typePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  itemName: { fontSize: 14, fontWeight: "500", color: "#333", textAlign: "center", paddingVertical: 2 },
});
