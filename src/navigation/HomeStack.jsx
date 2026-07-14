import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/home/HomeScreen";
import ProductDetailScreen from "../screens/home/ProductDetailScreen";

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#0D0D1A" },
        headerTintColor: "#00F5FF",
        headerTitleStyle: { fontFamily: "PressStart2P", fontSize: 12 },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: "DETAIL" }} />
    </Stack.Navigator>
  );
}