// import React, { useState } from "react";
// import { View, FlatList, Text, StyleSheet } from "react-native";
// import CategoryTabs from "../components/CategoryTabs";
// import SubTabs from "../components/SubTabs";
// import CollectionCard from "../components/CollectionCard";
// import ItemCard from "../components/ItemCard";
// import { Item, Collection, BookmarkState } from "../components/types";

// const categories = ["Collections", "Outfits", "Items"];
// const collections = ["+ Add new", "💼 Work", "🌴 Leisure", "🎀 Design"];
// const itemChips = ["Type", "Style", "Mood", "Color"];

// const DATA: Item[] = [
//   { id: "1", name: "Casual Shirt", type: "Top", image: "https://picsum.photos/id/1011/400/600" },
//   { id: "2", name: "Blue Jeans", type: "Bottom", image: "https://picsum.photos/id/1012/400/600" },
//   { id: "3", name: "Sneakers", type: "Shoes", image: "https://picsum.photos/id/1013/400/600" },
//   { id: "4", name: "Leather Jacket", type: "Outerwear", image: "https://picsum.photos/id/1014/400/600" },
//   { id: "5", name: "Summer Dress", type: "Dress", image: "https://picsum.photos/id/1015/400/600" },
//   { id: "6", name: "Handbag", type: "Bag", image: "https://picsum.photos/id/1016/400/600" },
// ];

// const COLLECTIONS: Collection[] = [
//   [DATA[0], DATA[1], DATA[2]],
//   [DATA[3], DATA[4], DATA[5]],
// ];

// const OUTFITS: Collection[] = [
//   [DATA[1], DATA[3], DATA[5]],
// ];

// const COLLECTION_MAPPING: { [key: string]: Collection } = {
//   "💼 Work": COLLECTIONS[0],
//   "🌴 Leisure": COLLECTIONS[1],
//   "🎀 Design": COLLECTIONS[1],
// };

// const SavedScreen: React.FC = () => {
//   const [activeTab, setActiveTab] = useState<typeof categories[number]>("Collections");
//   const [activeItemChip, setActiveItemChip] = useState<string>("");
//   const [activeCollection, setActiveCollection] = useState<string>("");
//   const [bookmarked, setBookmarked] = useState<BookmarkState>({});

//   const toggleBookmark = (id: string) => setBookmarked(prev => ({ ...prev, [id]: !prev[id] }));

//   const getFilteredData = () => {
//     if (activeTab === "Items") {
//       if (!activeItemChip) return DATA;
//       switch (activeItemChip) {
//         case "Type":
//           return DATA.filter(item => item.type);
//         case "Style":
//           return DATA.filter(item => ["Top", "Bottom", "Dress"].includes(item.type));
//         case "Mood":
//           return DATA.filter(item => ["Leather Jacket", "Summer Dress"].includes(item.name));
//         case "Color":
//           return DATA.filter(item => ["Blue Jeans"].includes(item.name));
//         default:
//           return DATA;
//       }
//     } else if (activeTab === "Collections") {
//       if (!activeCollection || activeCollection === "+ Add new") return COLLECTIONS;
//       return [COLLECTION_MAPPING[activeCollection]] || [];
//     } else if (activeTab === "Outfits") {
//       return OUTFITS;
//     }
//     return [];
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: "#f7f6f4" }}>
//       <Text style={styles.title}>Saved</Text>

//       <View style={styles.categoryWrapper}>
//         <CategoryTabs categories={categories} activeTab={activeTab} setActiveTab={setActiveTab} />
//       </View>

//       {activeTab === "Items" && (
//         <SubTabs tabs={itemChips || []} activeTab={activeItemChip} setActiveTab={setActiveItemChip} showIcon />
//       )}

//       {activeTab === "Collections" && (
//         <SubTabs tabs={collections || []} activeTab={activeCollection} setActiveTab={setActiveCollection} />
//       )}

//       <View style={{ flex: 1 }}>
//         <FlatList
//           data={getFilteredData()}
//           keyExtractor={(_, idx) => `${activeTab}-${idx}`}
//           key={activeTab === "Items" ? "items" : "collections"}
//           renderItem={({ item }) =>
//             activeTab === "Items" ? (
//               <ItemCard item={item as Item} bookmarked={bookmarked} toggleBookmark={toggleBookmark} />
//             ) : (
//               <CollectionCard item={item as Collection} bookmarked={bookmarked} toggleBookmark={toggleBookmark} />
//             )
//           }
//           numColumns={activeTab === "Items" ? 2 : 1}
//           columnWrapperStyle={activeTab === "Items" ? { justifyContent: "space-between", paddingHorizontal: 15 } : undefined}
//           contentContainerStyle={{ paddingBottom: 30, paddingTop: 10, paddingHorizontal: 15 }}
//           showsVerticalScrollIndicator={false}
//         />
//       </View>
//     </View>
//   );
// };

// export default SavedScreen;

// const styles = StyleSheet.create({
//   title: {
//     fontSize: 20,
//     fontWeight: "bold",
//     paddingTop: 30,
//     paddingHorizontal: 15,
//     paddingBottom: 10,
//     color: "#333",
//   },
//   categoryWrapper: {
//     paddingHorizontal: 15,
//     marginBottom: 10,
//   },
// });


import React, { useState } from "react";
import { View, ScrollView, Text, StyleSheet, FlatList } from "react-native";
import CategoryTabs from "../components/CategoryTabs";
import SubTabs from "../components/SubTabs";
import CollectionCard from "../components/CollectionCard";
import ItemCard from "../components/ItemCard";
import { Item, Collection, BookmarkState } from "../components/types";

const categories = ["Collections", "Outfits", "Items"];
const collections = ["+ Add new", "💼 Work", "🌴 Leisure", "🎀 Design"];
const itemChips = ["Type", "Style", "Mood", "Color"];

const DATA: Item[] = [
  { id: "1", name: "Casual Shirt", type: "Top", image: "https://picsum.photos/id/1011/400/600" },
  { id: "2", name: "Blue Jeans", type: "Bottom", image: "https://picsum.photos/id/1012/400/600" },
  { id: "3", name: "Sneakers", type: "Shoes", image: "https://picsum.photos/id/1013/400/600" },
  { id: "4", name: "Leather Jacket", type: "Outerwear", image: "https://picsum.photos/id/1014/400/600" },
  { id: "5", name: "Summer Dress", type: "Dress", image: "https://picsum.photos/id/1015/400/600" },
  { id: "6", name: "Handbag", type: "Bag", image: "https://picsum.photos/id/1016/400/600" },
];

const COLLECTIONS: Collection[] = [
  [DATA[0], DATA[1], DATA[2]],
  [DATA[3], DATA[4], DATA[5]],
];

const OUTFITS: Collection[] = [
  [DATA[1], DATA[3], DATA[5]],
];

const COLLECTION_MAPPING: { [key: string]: Collection } = {
  "💼 Work": COLLECTIONS[0],
  "🌴 Leisure": COLLECTIONS[1],
  "🎀 Design": COLLECTIONS[1],
};

const CARD_WIDTH = 180;

const SavedScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<typeof categories[number]>("Collections");
  const [activeItemChip, setActiveItemChip] = useState<string>("");
  const [activeCollection, setActiveCollection] = useState<string>("");
  const [bookmarked, setBookmarked] = useState<BookmarkState>({});

  const toggleBookmark = (id: string) => setBookmarked(prev => ({ ...prev, [id]: !prev[id] }));

  const getFilteredData = () => {
    if (activeTab === "Items") {
      if (!activeItemChip) return DATA;
      switch (activeItemChip) {
        case "Type":
          return DATA.filter(item => item.type);
        case "Style":
          return DATA.filter(item => ["Top", "Bottom", "Dress"].includes(item.type));
        case "Mood":
          return DATA.filter(item => ["Leather Jacket", "Summer Dress"].includes(item.name));
        case "Color":
          return DATA.filter(item => ["Blue Jeans"].includes(item.name));
        default:
          return DATA;
      }
    } else if (activeTab === "Collections") {
      if (!activeCollection || activeCollection === "+ Add new") return COLLECTIONS;
      return [COLLECTION_MAPPING[activeCollection]] || [];
    } else if (activeTab === "Outfits") {
      return OUTFITS;
    }
    return [];
  };

  const filteredData = getFilteredData();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f7f6f4" }} contentContainerStyle={{ paddingBottom: 30 }}>
      <Text style={styles.title}>Saved</Text>
      <View style={styles.categoryWrapper}>
        <CategoryTabs categories={categories} activeTab={activeTab} setActiveTab={setActiveTab} />
      </View>

      {activeTab === "Items" && (
        <SubTabs tabs={itemChips || []} activeTab={activeItemChip} setActiveTab={setActiveItemChip} showIcon />
      )}

      {activeTab === "Collections" && (
        <SubTabs tabs={collections || []} activeTab={activeCollection} setActiveTab={setActiveCollection} />
      )}

      <View style={{ paddingHorizontal: 15 }}>
        {activeTab === "Items" ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
            {filteredData.map(item => (
              <ItemCard
                key={item.id}
                item={item}
                bookmarked={bookmarked}
                toggleBookmark={toggleBookmark}
                width={CARD_WIDTH}
              />
            ))}
          </View>
        ) : (
          filteredData.map((collection, idx) => (
            <CollectionCard
              key={idx}
              item={collection}
              bookmarked={bookmarked}
              toggleBookmark={toggleBookmark}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
};

export default SavedScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "bold",
    paddingTop: 30,
    paddingHorizontal: 15,
    paddingBottom: 10,
    color: "#333",
  },
  categoryWrapper: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
});
