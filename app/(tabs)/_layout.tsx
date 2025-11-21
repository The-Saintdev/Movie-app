import { StyleSheet, Text, View } from 'react-native'
import { Feather, MaterialIcons } from "@expo/vector-icons";
import React from 'react'
import { Tabs } from "expo-router";

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // 🔥 MAIN TAB BAR STYLING
        tabBarStyle: {
          backgroundColor: "skyblue",
          borderTopColor: "transparent",
          height: 75,
          bottom: 0,
        },

        tabBarItemStyle: {
          paddingTop: 10, // correct place for spacing
          paddingBottom: 10, // correct place for spacing
        },

        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "#7142ffff",

        tabBarLabelStyle: {
          fontSize: 16,
          // color: "white",
          fontWeight: "600",
          marginTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="details"
        options={{
          title: "Movie Details",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="movie" size={28} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Feather name="settings" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

export default _layout

const styles = StyleSheet.create({})