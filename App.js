import RootNavigator from "./src/navigation/RootNavigator";
import { AuthProvider } from "./src/context/AuthContext";
import { useFonts } from "expo-font";
import { ActivityIndicator, View } from "react-native";

export default function App() {

  const [fontsLoaded] = useFonts({
    CHOLE: require("./src/assets/fonts/CHOLE.ttf"),
  });

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#2E8B57" />
      </View>
    );
  }

  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}