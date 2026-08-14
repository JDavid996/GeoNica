import { useEffect, useState } from "react";
import { Text, TouchableOpacity, Alert, FlatList, View, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { logout } from "../../services/authService";
import { getPlaces } from "../../services/placesService";
import { useNavigation } from "@react-navigation/native";
import PlaceCard from "../../components/PlaceCard";
import styles from "../../styles/HomeStyles";

export default function HomeScreen() {

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const { profile } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    loadPlaces();
  }, []);

  const searchPlaces = (text) => {

    setSearch(text);

    if (text.trim() === "") {
      setFilteredPlaces(places);
      return;
    }

    const filtered = places.filter((place) =>
      place.name.toLowerCase().includes(text.toLowerCase()) ||
      place.department.toLowerCase().includes(text.toLowerCase()) ||
      place.category.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredPlaces(filtered);

  };

  const filterByCategory = (category) => {

    setSelectedCategory(category);

    if (category === "Todos") {

      if (search === "") {
        setFilteredPlaces(places);
      } else {
        searchPlaces(search);
      }

      return;
    }

    const filtered = places.filter(
      place => place.category === category
    );

    if (search !== "") {

      const result = filtered.filter(place =>
        place.name.toLowerCase().includes(search.toLowerCase())
      );

      setFilteredPlaces(result);

    } else {

      setFilteredPlaces(filtered);

    }

  };

  const categories = [
    { name: "Todos", icon: "🌎" },
    { name: "Playas", icon: "🏖️" },
    { name: "Volcanes", icon: "🌋" },
    { name: "Naturaleza", icon: "🌿" },
    { name: "Cultura", icon: "🏛️" },
    { name: "Gastronomía", icon: "🍽️" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const loadPlaces = async () => {
    try {
      const data = await getPlaces();
      setPlaces(data);
      setFilteredPlaces(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      Alert.alert("Error", "No fue posible cerrar sesión.");
    }
  };

  return (

    <SafeAreaView style={styles.container}>

      <FlatList
        data={filteredPlaces}
        keyExtractor={(item) => item.id}

        ListHeaderComponent={

          <>
            <View style={styles.header}>

              <View>

                <Text style={styles.greeting}>
                  👋 Hola,
                </Text>

                <Text style={styles.title}>
                  {profile?.name || "Turista"}
                </Text>

              </View>

              <TouchableOpacity
                style={styles.avatar}
                onPress={handleLogout}
              >

                <Ionicons
                  name="person"
                  size={28}
                  color="#FFFFFF"
                />

              </TouchableOpacity>

            </View>

            <View style={styles.searchContainer}>

              <Ionicons
                name="search"
                size={20}
                color="#777"
              />

              <TextInput
                style={styles.searchInput}
                placeholder="Buscar un lugar..."
                value={search}
                onChangeText={searchPlaces}
                placeholderTextColor="#999"
              />

            </View>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={categories}
              keyExtractor={(item) => item.name}
              contentContainerStyle={styles.categoriesContainer}
              renderItem={({ item }) => (

                <TouchableOpacity
                  onPress={() => filterByCategory(item.name)}
                  style={[
                    styles.categoryButton,
                    selectedCategory === item.name &&
                    styles.categorySelected,
                  ]}
                >

                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === item.name &&
                      styles.categoryTextSelected,
                    ]}
                  >
                    {item.icon}{item.name}
                  </Text>

                </TouchableOpacity>

              )}
            />

            <Text style={styles.sectionTitle}>
              Lugares destacados
            </Text>

          </>

        }

        ListEmptyComponent={
          <View
            style={{
              alignItems: "center",
              marginTop: 60,
            }}
          >
            <Ionicons
              name="search"
              size={60}
              color="#CCC"
            />

            <Text
              style={{
                marginTop: 15,
                color: "#777",
                fontSize: 16,
              }}
            >
              No se encontraron lugares.
            </Text>
          </View>
        }

        renderItem={({ item }) => (

          <PlaceCard
            place={item}
            onPress={() =>
              navigation.navigate("PlaceDetail", {
                place: item,
              })
            }
          />

        )}

      />

    </SafeAreaView>

  );

}