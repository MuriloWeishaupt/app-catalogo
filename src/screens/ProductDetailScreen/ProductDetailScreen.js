import { View, Text, Image, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import api from "../../services/Api";
import styles from "./styles";

export default function ProductDetailScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    }

    fetchProduct();
  }, []);

  if (!product) return <Text style={styles.loading}>Carregando...</Text>;

  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} />
      </View>

      <View style={styles.card}>

        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>R$ {product.price}</Text>

          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              {product.discountPercentage}% OFF
            </Text>
          </View>
        </View>

        <Text style={styles.rating}>
          ⭐ {product.rating} / 5
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.button}>
          <Text style={styles.buttonText}>
            Comprar agora
          </Text>
        </View>

      </View>

    </ScrollView>
  );
}