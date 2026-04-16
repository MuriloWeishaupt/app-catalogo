import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import ProductListScreen from "./ProductListScreen/ProductListScreen";

export default function HomeScreen({ navigation }) {
  const [categoria, setCategoria] = useState("womens-dresses");

  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
      

      <View style={{
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 10
      }}>
        
        <TouchableOpacity onPress={() => setCategoria("womens-dresses")}>
          <Text style={{
            fontWeight: categoria === "womens-dresses" ? "bold" : "normal"
          }}>
            Feminino
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCategoria("mens-shirts")}>
          <Text style={{
            fontWeight: categoria === "mens-shirts" ? "bold" : "normal"
          }}>
            Masculino
          </Text>
        </TouchableOpacity>

      </View>

      <ProductListScreen 
        category={categoria} 
        navigation={navigation} 
      />

    </View>
  );
}