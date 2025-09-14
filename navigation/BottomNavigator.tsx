import React from "react";
import { View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SavedScreen from "../screens/SavedScreen";
import { Ionicons, Feather } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

const BottomNavigator: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: "red",
      tabBarInactiveTintColor: "#A4A4A4",
      tabBarStyle: [{ backgroundColor: "#f7f6f4" }],
      headerShown: false,
    }}
  >
    <Tab.Screen
      name="Home"
      component={SavedScreen}
      options={{
        tabBarLabel: () => null,
        tabBarIcon: ({ focused }) => <Feather name="home" size={28} color={focused ? "red" : "#A4A4A4"} />,
      }}
    />
    <Tab.Screen
      name="Contest"
      component={SavedScreen}
      options={{
        tabBarLabel: () => null,
        tabBarIcon: ({ focused }) => (
          <View>
            <View
              style={{
                width: 25,
                borderWidth: 2,
                borderRadius: 6,
                height: 25,
                alignItems: "center",
                borderColor: focused ? "red" : "#A4A4A4",
              }}
            >
              <View
                style={{
                  width: 2,
                  height: 23,
                  backgroundColor: focused ? "red" : "#A4A4A4",
                }}
              />
            </View>
          </View>
        ),
      }}
    />
    <Tab.Screen
      name="Login"
      component={SavedScreen}
      options={{
        tabBarLabel: () => null,
        tabBarIcon: ({ focused }) => (
          <Ionicons name="bookmark-outline" size={28} color={focused ? "red" : "#A4A4A4"} />
        ),
      }}
    />
  </Tab.Navigator>
);

export default BottomNavigator;
