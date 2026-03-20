import { Link } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10
      }}
    >
      <Text style={{ fontSize: 30 }}>Calculadora</Text>

      <Link href="/soma" asChild>
        <TouchableOpacity style={btn}>
          <Text style={txt}>Soma</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/subtracao" asChild>
        <TouchableOpacity style={btn}>
          <Text style={txt}>Subtração</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/multiplicacao" asChild>
        <TouchableOpacity style={btn}>
          <Text style={txt}>Multiplicação</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/divisao" asChild>
        <TouchableOpacity style={btn}>
          <Text style={txt}>Divisão</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const btn = {
  backgroundColor: "black",
  padding: 15,
  borderRadius: 10,
  width: 200,
  alignItems: "center" as const
};

const txt = {
  color: "white"
};