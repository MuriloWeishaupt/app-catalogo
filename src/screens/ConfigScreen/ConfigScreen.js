import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function ConfigScreen({ setIsLogged }) {
  return (
    <View style={styles.container}>

      <View style={styles.profile}>
        <View style={styles.avatar} />
        <Text style={styles.name}>Murilo</Text>
        <Text style={styles.email}>murilo@email.com</Text>
      </View>

      <View style={styles.options}>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Minha Conta</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Pedidos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optionText}>Ajuda</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.logout}
        onPress={() => setIsLogged(false)}
      >
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

    </View>
  );
}