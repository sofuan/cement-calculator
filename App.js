import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from "react-native";

export default function App() {
  const [inputs, setInputs] = useState({
    LOI: "",
    Al2O3: "",
    Fe2O3: "",
    SiO2: "",
    CaO: "",
    MgO: "",
  });

  const [results, setResults] = useState(null);
  const [showInfo, setShowInfo] = useState(false);

  const handleChange = (name, value) => {
    setInputs({ ...inputs, [name]: value });
  };

  const calculate = () => {
    try {
      const LOI = parseFloat(inputs.LOI) || 0;
      const Al2O3 = parseFloat(inputs.Al2O3) || 0;
      const Fe2O3 = parseFloat(inputs.Fe2O3) || 0;
      const SiO2 = parseFloat(inputs.SiO2) || 0;
      const CaO = parseFloat(inputs.CaO) || 0;
      const MgO = parseFloat(inputs.MgO) || 0;

      if (Al2O3 + Fe2O3 === 0 || (2.8 * SiO2 + 1.18 * Al2O3 + 0.65 * Fe2O3) === 0 || Fe2O3 === 0) {
        Alert.alert("خطأ", "تحقق من القيم المدخلة (القسمة على صفر غير مسموح).");
        return;
      }

      const TOTAL = LOI + Al2O3 + Fe2O3 + SiO2 + CaO + MgO;
      const LSF = (CaO / (2.8 * SiO2 + 1.18 * Al2O3 + 0.65 * Fe2O3)) * 100;
      const SM = SiO2 / (Al2O3 + Fe2O3);
      const AM = Al2O3 / Fe2O3;
      const Lph = (3 * Al2O3 + 2.25 * Fe2O3 + MgO + 1) * 1.55;

      setResults({
        TOTAL: TOTAL.toFixed(2),
        LSF: LSF.toFixed(2),
        SM: SM.toFixed(2),
        AM: AM.toFixed(2),
        Lph: Lph.toFixed(2),
      });
    } catch (error) {
      Alert.alert("خطأ", "تأكد من إدخال قيم صحيحة.");
    }
  };

  if (showInfo) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
        <Text style={{ fontSize: 18, marginBottom: 20 }}>برمجة وتصميم سفيان 😎</Text>
        <TouchableOpacity
          style={{
            backgroundColor: "#007BFF",
            padding: 10,
            borderRadius: 10,
          }}
          onPress={() => setShowInfo(false)}
        >
          <Text style={{ color: "#fff" }}>رجوع</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>حاسبة معاملات الأسمنت</Text>

      {["LOI", "Al2O3", "Fe2O3", "SiO2", "CaO", "MgO"].map((key) => (
        <TextInput
          key={key}
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 10,
            width: "80%",
            marginBottom: 10,
            borderRadius: 8,
            textAlign: "center",
          }}
          keyboardType="numeric"
          placeholder={key}
          value={inputs[key]}
          onChangeText={(text) => handleChange(key, text)}
        />
      ))}

      <TouchableOpacity
        style={{
          backgroundColor: "green",
          padding: 12,
          borderRadius: 10,
          marginBottom: 20,
        }}
        onPress={calculate}
      >
        <Text style={{ color: "#fff", fontSize: 16 }}>حساب</Text>
      </TouchableOpacity>

      {results && (
        <View style={{ marginTop: 20, alignItems: "center" }}>
          {Object.keys(results).map((key) => (
            <Text key={key} style={{ fontSize: 16, marginBottom: 5 }}>
              {key}: {results[key]}
            </Text>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: "#007BFF",
          padding: 10,
          borderRadius: 10,
          marginTop: 30,
        }}
        onPress={() => setShowInfo(true)}
      >
        <Text style={{ color: "#fff" }}>معلومات حول التطبيق</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}