import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  getFavorites,
  toggleFavorite,
} from "../../services/favoritesService";

import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";

import styles from "../../styles/PlaceDetailStyles";

export default function PlaceDetailScreen({ route, navigation }) {

  const { place } = route.params;
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const latitude = Number(place.latitude);
  const longitude = Number(place.longitude);

  useEffect(() => {

    const loadFavoriteStatus = async () => {

      if (!user || !place?.id) {
        return;
      }

      try {

        const favorites = await getFavorites(user.uid);

        setIsFavorite(
          favorites.includes(place.id)
        );

      } catch (error) {

        console.log(
          "Error cargando favoritos:",
          error
        );

      }

    };

    loadFavoriteStatus();

  }, [user, place]);

  const handleFavorite = async () => {

    if (!user || !place?.id || favoriteLoading) {
      return;
    }

    try {

      setFavoriteLoading(true);

      await toggleFavorite(
        user.uid,
        place.id,
        isFavorite
      );

      setIsFavorite(!isFavorite);

    } catch (error) {

      console.log(
        "Error actualizando favorito:",
        error
      );

    } finally {

      setFavoriteLoading(false);

    }

  };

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
            onPress={handleFavorite}
            disabled={favoriteLoading}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={25}
              color={isFavorite ? "#FF4D67" : "#FFFFFF"}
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