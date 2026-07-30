import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/PlaceCardStyles";

export default function PlaceCard({ place, onPress }) {

  return (

    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={onPress}
    >

      <View>

        <Image
          source={{ uri: place.image }}
          style={styles.image}
        />

        <TouchableOpacity style={styles.favorite}>

          <Ionicons
            name="heart-outline"
            size={24}
            color="#FFF"
          />

        </TouchableOpacity>

      </View>

      <View style={styles.content}>

        <View style={styles.row}>

          <Text
            style={styles.title}
            numberOfLines={1}
          >
            {place.name}
          </Text>

          <View style={styles.rating}>

            <Ionicons
              name="star"
              size={16}
              color="#FFD700"
            />

            <Text style={styles.ratingText}>
              {place.rating || "4.8"}
            </Text>

          </View>

        </View>

        <View style={styles.location}>

          <Ionicons
            name="location"
            size={16}
            color="#2E8B57"
          />

          <Text style={styles.department}>
            {place.department}
          </Text>

        </View>

        <View style={styles.categoryBadge}>

          <Text style={styles.categoryText}>
            {place.category}
          </Text>

        </View>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {place.description}
        </Text>

      </View>

    </TouchableOpacity>

  );

}