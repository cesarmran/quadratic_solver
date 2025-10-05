import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { solveAndFormat, NotQuadraticError } from "./solver";

export default function IndexScreen() {
  const [aStr, setAStr] = useState("1");
  const [bStr, setBStr] = useState("5");
  const [cStr, setCStr] = useState("6");

  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");

  const onSolve = () => {
    const a = parseFloat(aStr.replace(",", "."));
    const b = parseFloat(bStr.replace(",", "."));
    const c = parseFloat(cStr.replace(",", "."));

    if ([a, b, c].some((n) => Number.isNaN(n))) {
      Alert.alert("Aviso", "Ingresa valores numéricos válidos.");
      return;
    }

    try {
      const { r1, r2 } = solveAndFormat(a, b, c, 2);
      setR1(r1);
      setR2(r2);
    } catch (e) {
      if (e instanceof NotQuadraticError) {
        Alert.alert("Aviso", "No es una ecuación de segundo grado");
      } else {
        Alert.alert("Error", "Ocurrió un error inesperado");
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <Text style={styles.title}>Ecuaciones de segundo grado</Text>
        <Text style={styles.equation}>ax² + bx + c = 0</Text>

        <View style={styles.row}>
          <Text style={styles.label}>a:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={aStr}
            onChangeText={setAStr}
            placeholder="a"
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>b:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={bStr}
            onChangeText={setBStr}
            placeholder="b"
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>c:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={cStr}
            onChangeText={setCStr}
            placeholder="c"
          />
        </View>

        <Pressable style={styles.btn} onPress={onSolve}>
          <Text style={styles.btnText}>Resolver</Text>
        </Pressable>

        <View style={styles.row}>
          <Text style={styles.label}>Raíz 1:</Text>
          <TextInput style={styles.input} value={r1} editable={false} />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Raíz 2:</Text>
          <TextInput style={styles.input} value={r2} editable={false} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f3f4f6" },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 10,
  },
  title: {
    fontSize: 18,
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 8,
  },
  equation: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  label: { width: 26, fontSize: 16 },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "white",
  },
  btn: {
    alignSelf: "center",
    backgroundColor: "#2563eb",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    marginVertical: 6,
  },
  btnText: { color: "white", fontWeight: "600" },
});
