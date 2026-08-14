import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import styles from "../styles/PlaceCardStyles";

export default function PlaceCard({ place, onPress }) {

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={onPress}
    >

      {/* Imagen */}
      <View style={styles.imageContainer}>

        <Image
          source={{ uri: place.image }}
          style={styles.image}
        />

        {/* Botón favorito - por ahora solo visual */}
        <View style={styles.favoriteButton}>
          <Ionicons
            name="heart-outline"
            size={23}
            color="#FFFFFF"
          />
        </View>

      </View>

      {/* Información */}
      <View style={styles.content}>

        <View style={styles.titleRow}>

          <Text
            style={styles.title}
            numberOfLines={1}
          >
            {place.name}
          </Text>

          {place.rating && (
            <View style={styles.ratingContainer}>

              <Ionicons
                name="star"
                size={15}
                color="#F5B301"
              />

              <Text style={styles.rating}>
                {place.rating}
              </Text>

            </View>
          )}

        </View>

        <View style={styles.locationRow}>

          <Ionicons
            name="location-outline"
            size={16}
            color="#2E8B57"
          />

          <Text style={styles.department}>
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

        {place.description && (
          <Text
            style={styles.description}
            numberOfLines={2}
          >
            {place.description}
          </Text>
        )}

      </View>

    </TouchableOpacity>
  );
}