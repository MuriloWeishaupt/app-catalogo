import { FlatList, ActivityIndicator, Text, View } from "react-native";
import { useEffect, useState } from "react";
import api from "../../services/Api";
import ProductCard from "../../components/ProductCard/ProductCard";

export default function ProductListScreen({ category, navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchProducts() {
    try {
      setLoading(true);
      const response = await api.get(`/products/category/${category}`);
      setProducts(response.data.products);
    } catch (error) {
      console.log("Erro ao buscar produtos:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [category]);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <FlatList
      data={products}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() =>
            navigation.navigate("Detalhes", { id: item.id })
          }
        />
      )}
    />
  );
}