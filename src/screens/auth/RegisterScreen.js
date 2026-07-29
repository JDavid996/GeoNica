import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";

import { register } from "../../services/authService";
import styles from "../../styles/RegisterStyles";

export default function RegisterScreen({ navigation }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {

    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Completa todos los campos.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas no coinciden.");
      return;
    }

    try {

      await register(name, email, password);

      Alert.alert(
        "Éxito",
        "Cuenta creada correctamente."
      );

    } catch (error) {

      Alert.alert(
        "Error",
        error.message
      );

    }

  };

  return (

    <View style={styles.container}>

      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>
        Crear cuenta
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre completo"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirmar contraseña"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
      >

        <Text style={styles.buttonText}>
          Crear cuenta
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.login}>
          ¿Ya tienes cuenta? Inicia sesión
        </Text>

      </TouchableOpacity>

    </View>

  );
}