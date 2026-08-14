import { View, Text, TextInput, TouchableOpacity, Image, Alert } from "react-native";
import { useState } from "react";
import { login } from "../../services/authService";
import styles from "../../styles/LoginStyles";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async () => {
  try {
    await login(email, password);
    // No navigation.navigate("Home")
  } catch (error) {
    Alert.alert("Error", error.message);
  }
};

  return (

    <View style={styles.container}>

      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>
        GeoNica
      </Text>

      <Text style={styles.subtitle}>
        Descubre Nicaragua como nunca
      </Text>

      <TextInput
        placeholder="Usuario / Correo electrónico"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Contraseña"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Iniciar sesión</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
      >
        <Text style={styles.register}>
          ¿No tienes cuenta? Regístrate aquí
        </Text>
      </TouchableOpacity>

    </View>

  );
}