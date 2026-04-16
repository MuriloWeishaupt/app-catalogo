import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { useState } from "react";
import styles from "./styles";

export default function LoginScreen({ setIsLogged }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");

  function handleLogin() {

  if (!username || !password) {
    setErro("Por favor, preencha todos os campos.");
    return;
  }

  if (username.toLowerCase() != "admin" || password != "1234") {
    setErro("Username ou senha incorretos.");
    return;
  }

  setErro("");
  setIsLogged(true);
}
  return (
    <View style={styles.container}>

      <View style={styles.topHalf} />
      <View style={styles.bottomHalf} />

      <View style={styles.content}>

      <Text style={styles.title}>Bem-vindo de volta!</Text>
      <Text style={styles.subtitle}>Insira seus dados para entrar na sua conta.</Text>

      <View style={styles.loginArea}>

      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.textInput}
        value={username}
        onChangeText={(text) => {
          setUsername(text);
          setErro("");
        }}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        secureTextEntry={true}
        style={styles.textInput}
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setErro("");

        }}
      />

      {erro ? <Text style={styles.error}>{erro}</Text> : null}

      <TouchableOpacity style={styles.loginButton} title="Entrar" onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Entrar</Text>
      </TouchableOpacity>
      </View>
      </View>
    </View>
  );
}