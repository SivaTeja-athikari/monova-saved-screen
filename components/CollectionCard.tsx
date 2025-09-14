import React from "react";
import { View, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Collection, BookmarkState } from "./types";

interface Props {
  item: Collection;
  bookmarked: BookmarkState;
  toggleBookmark: (id: string) => void;
}

const CollectionCard: React.FC<Props> = ({ item, bookmarked, toggleBookmark }) => {
  const [big, small1, small2] = item;
  const cardId = big.id;
  return (
    <View style={styles.collectionCard}>
      <View style={{ flexDirection: "row" }}>
        <Image source={{ uri: big.image }} style={styles.bigImg} />
        <View style={{ marginLeft: 8, flex: 1, justifyContent: "space-between" }}>
          <Image source={{ uri: small1.image }} style={styles.smallImg} />
          <Image source={{ uri: small2.image }} style={styles.smallImg} />
        </View>
      </View>
      <TouchableOpacity style={styles.cardBookmark} onPress={() => toggleBookmark(cardId)}>
        <Ionicons name="bookmark" size={22} color={bookmarked[cardId] ? "#555" : "#d1d5db"} />
      </TouchableOpacity>
    </View>
  );
};

export default CollectionCard;

const styles = StyleSheet.create({
  collectionCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 15,
    marginBottom: 16,
    overflow: "hidden",
    position: "relative",
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  bigImg: { width: "60%", height: 200, borderRadius: 12 },
  smallImg: { width: "100%", height: 95, borderRadius: 12 },
  cardBookmark: {
    position: "absolute",
    right: 12,
    bottom: 12,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
});
