import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function Subtracao() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState(0);

  function calcular() {
    setResultado(Number(n1) - Number(n2));
  }

  return (
    <View style={container}>
      <Text style={title}>Subtração</Text>

      <TextInput placeholder="Número 1" onChangeText={setN1} style={input}/>
      <TextInput placeholder="Número 2" onChangeText={setN2} style={input}/>

      <TouchableOpacity onPress={calcular} style={btn}>
        <Text style={{ color: "white" }}>Calcular</Text>
      </TouchableOpacity>

      <Text style={result}>Resultado: {resultado}</Text>
    </View>
  );
}

const container = {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  gap: 10
};

const title = {
  fontSize: 30
};

const input = {
  backgroundColor: "#eee",
  width: 200,
  padding: 10,
  borderRadius: 10
};

const btn = {
  backgroundColor: "black",
  padding: 15,
  borderRadius: 10
};

const result = {
  fontSize: 20,
  marginTop: 10
};