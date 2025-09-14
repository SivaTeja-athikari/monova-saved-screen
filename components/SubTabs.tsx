import React from "react";
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

interface Props {
  tabs?: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showIcon?: boolean;
}

const SubTabs: React.FC<Props> = ({ tabs = [], activeTab, setActiveTab, showIcon }) => (
  <View style={styles.container}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subTabScroll}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        const isAddNew = tab === "+ Add new";

        return (
          <TouchableOpacity
            key={tab}
            style={[
              styles.subTab,
              isActive && { borderColor: "#ece0d8", backgroundColor: "#f7e6de" },
              isAddNew && styles.subTabAddNew
            ]}
            onPress={() => {
              if (!isAddNew) setActiveTab(isActive ? "" : tab);
            }}
            activeOpacity={isAddNew ? 1 : 0.7}
          >
            <Text
              style={[styles.subTabText, isAddNew && { color: "#b0a090" }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {tab}
            </Text>
            {showIcon && !isAddNew && <Feather name="chevron-down" size={14} color="#333" />}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  </View>
);

export default SubTabs;

const styles = StyleSheet.create({
  container: {
    height: 40,
    marginBottom: 12,
  },
  subTabScroll: {
    paddingLeft: 15,
    alignItems: "center",
  },
  subTab: {
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: "#f5f5f5",
    borderWidth: 1,
    borderColor: "#ece0d8",
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    height: 32,
  },
  subTabText: {
    fontSize: 12,
    color: "#333",
    lineHeight: 16,
  },
  subTabAddNew: {
    borderStyle: "dashed",
    borderColor: "#d1c2b0",
    backgroundColor: "#f0e6e0",
  },
});
