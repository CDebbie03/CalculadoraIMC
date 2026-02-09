import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useIMC } from "../context/IMCContext";

export const IMCForm: React.FC = () => {
  const {
    weightKg,
    heightM,
    increaseWeight,
    decreaseWeight,
    increaseHeight,
    decreaseHeight,
    setWeightKg,
    setHeightM,
  } = useIMC();

  // Inputs controlados como string 
  const [weightText, setWeightText] = useState(String(weightKg));
  const [heightText, setHeightText] = useState(String(heightM));

  
  useMemo(() => setWeightText(String(weightKg)), [weightKg]);
  useMemo(() => setHeightText(String(heightM)), [heightM]);

  const onChangeWeight = (text: string) => {
    setWeightText(text);
    const n = Number(text.replace(",", "."));
    if (!Number.isNaN(n)) setWeightKg(n);
  };

  const onChangeHeight = (text: string) => {
    setHeightText(text);
    const n = Number(text.replace(",", "."));
    if (!Number.isNaN(n)) setHeightM(n);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Formulario</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Peso (kg)</Text>
        <TextInput
          value={weightText}
          onChangeText={onChangeWeight}
          keyboardType="decimal-pad"
          style={styles.input}
          placeholder="Ej: 70"
        />
      </View>

      <View style={styles.controls}>
        <Pressable style={styles.btn} onPress={decreaseWeight}>
          <Text style={styles.btnText}>- 1 kg</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={increaseWeight}>
          <Text style={styles.btnText}>+ 1 kg</Text>
        </Pressable>
      </View>

      <View style={[styles.row, { marginTop: 16 }]}>
        <Text style={styles.label}>Altura (m)</Text>
        <TextInput
          value={heightText}
          onChangeText={onChangeHeight}
          keyboardType="decimal-pad"
          style={styles.input}
          placeholder="Ej: 1.70"
        />
      </View>

      <View style={styles.controls}>
        <Pressable style={styles.btn} onPress={decreaseHeight}>
          <Text style={styles.btnText}>- 1 cm</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={increaseHeight}>
          <Text style={styles.btnText}>+ 1 cm</Text>
        </Pressable>
      </View>

      <Text style={styles.hint}>
        Nota: 1 cm = 0.01 m. Cada cambio recalcula tu IMC automáticamente.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, borderWidth: 1, gap: 10 },
  title: { fontSize: 18, fontWeight: "700" },
  row: { gap: 6 },
  label: { fontSize: 14, fontWeight: "600" },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10 },
  controls: { flexDirection: "row", gap: 10, marginTop: 6 },
  btn: { flex: 1, borderWidth: 1, borderRadius: 10, padding: 12, alignItems: "center" },
  btnText: { fontWeight: "700" },
  hint: { marginTop: 6, fontSize: 12, opacity: 0.7 },
});
