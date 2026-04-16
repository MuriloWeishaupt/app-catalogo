import { View, Text, Image, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function ProductCard({ product, onPress}) {
    return (
        <View style={styles.cardWrapper}>
            <TouchableOpacity onPress={onPress}>
                <View style={styles.containerCard}>
                    <Image style={styles.cardImage} source={{ uri: product.thumbnail }} />
                    <Text style={styles.name}>{product.title}</Text>
                    <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}