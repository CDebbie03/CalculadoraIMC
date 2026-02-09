import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { IMCForm } from "../components/IMCForm";
import { IMCResult } from "../components/IMCResult";

export const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Calculadora de IMC</Text>
        <Text style={styles.subheader}>IMC = peso (kg) / (altura (m))²</Text>

        <IMCForm />
        <IMCResult />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { padding: 16, gap: 14 },
  header: { fontSize: 26, fontWeight: "900" },
  subheader: { fontSize: 14, opacity: 0.7 },
});
