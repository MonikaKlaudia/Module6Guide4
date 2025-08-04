import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Counter from "../components/Counter";
import Collapsible from "../components/Collapsible";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native + TypeScript</Text>
      <Counter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
