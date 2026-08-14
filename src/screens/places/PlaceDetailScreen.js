import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";

import styles from "../../styles/PlaceDetailStyles";

export default function PlaceDetailScreen({ route, navigation }) {

  const { place } = route.params;

  const latitude = Number(place.latitude);
  const longitude = Number(place.longitude);

  const openMaps = async () => {

    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

    try {

      await Linking.openURL(url);

    } catch (error) {

      Alert.alert(
        "Error",
        "No fue posible abrir Google Maps."
      );

    }

  };

  return (

    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* Imagen principal */}

        <View style={styles.imageContainer}>

          <Image
            source={{ uri: place.image }}
            style={styles.image}
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >

            <Ionicons
              name="arrow-back"
              size={25}
              color="#FFFFFF"
            />

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.favoriteButton}
          >

            <Ionicons
              name="heart-outline"
              size={25}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>

        {/* Información */}

        <View style={styles.content}>

          <Text style={styles.title}>
            {place.name}
          </Text>

          <View style={styles.locationRow}>

            <Ionicons
              name="location"
              size={19}
              color="#2E8B57"
            />

            <Text style={styles.location}>
              {place.department}
            </Text>

          </View>

          {place.category && (

            <View style={styles.categoryBadge}>

              <Text style={styles.categoryText}>
                {place.category}
              </Text>

            </View>

          )}

          {place.rating && (

            <View style={styles.ratingContainer}>

              <Ionicons
                name="star"
                size={20}
                color="#F5B301"
              />

              <Text style={styles.rating}>
                {place.rating}
              </Text>

              <Text style={styles.ratingLabel}>
                Calificación
              </Text>

            </View>

          )}

          {/* Descripción */}

          <Text style={styles.sectionTitle}>
            Sobre este lugar
          </Text>

          <Text style={styles.description}>
            {place.description ||
              "No hay una descripción disponible para este lugar."}
          </Text>

          {/* Mapa */}

          <Text style={styles.sectionTitle}>
            Ubicación
          </Text>

          <MapView
            style={styles.map}
            initialRegion={{
              latitude,
              longitude,
              latitudeDelta: 0.03,
              longitudeDelta: 0.03,
            }}
          >

            <Marker
              coordinate={{
                latitude,
                longitude,
              }}
              title={place.name}
              description={place.department}
            />

          </MapView>

          <TouchableOpacity
            style={styles.directionsButton}
            onPress={openMaps}
            activeOpacity={0.85}
          >

            <Ionicons
              name="navigate"
              size={21}
              color="#FFFFFF"
            />

            <Text style={styles.directionsButtonText}>
              Cómo llegar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </View>

  );
}