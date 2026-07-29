import { View, Text, TouchableOpacity, Alert } from "react-native";
import { logout } from "../../services/authService";
import styles from "../../styles/HomeStyles";

export default function HomeScreen() {

    const handleLogout = async () => {

      console.log("Botón presionado");

        try {

            await logout();

            console.log("Sesión cerrada");

        } catch (error) {

            Alert.alert(
                "Error",
                "No fue posible cerrar sesión."
            );

        }

    };

    return (

        <View style={styles.container}>

            <Text style={styles.emoji}>
                🌎
            </Text>

            <Text style={styles.title}>
                ¡Bienvenido a GeoNica!
            </Text>

            <Text style={styles.subtitle}>
                Descubre los lugares turísticos ocultos de Nicaragua.
            </Text>

            <View style={styles.searchBox}>

                <Text style={styles.searchText}>
                    🔍 Buscar lugares...
                </Text>

            </View>

            <Text style={styles.section}>
                Lugares destacados
            </Text>

            <View style={styles.card}>
                <Text>📍 Laguna de Apoyo</Text>
            </View>

            <View style={styles.card}>
                <Text>📍 Cañón de Somoto</Text>
            </View>

            <View style={styles.card}>
                <Text>📍 Reserva Indio Maíz</Text>
            </View>

            <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
            >

                <Text style={styles.logoutText}>
                    Cerrar sesión
                </Text>

            </TouchableOpacity>

        </View>

    );

}