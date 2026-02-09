import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useIMC } from "../context/IMCContext";

export const IMCResult: React.FC = () => {
  const { result } = useIMC();

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Resultado</Text>
      <Text style={styles.imc}>IMC: {result.imc}</Text>
      <Text style={styles.category}>Categoría: {result.category}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, borderWidth: 1, gap: 10 },
  title: { fontSize: 18, fontWeight: "700" },
  imc: { fontSize: 22, fontWeight: "800" },
  category: { fontSize: 16, fontWeight: "700" },
});
