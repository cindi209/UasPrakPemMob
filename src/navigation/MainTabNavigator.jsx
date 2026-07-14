import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "react-native";
import HomeStack from "./HomeStack";
import CartScreen from "../screens/cart/CartScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import { useCart } from "../context/CartContext";

const Tab = createBottomTabNavigator();

function CartIcon({ color, size }) {
  const { totalItems } = useCart();
  return (
    <View>
      <Ionicons name="cart" color={color} size={size} />
      {totalItems > 0 ? (
        <View className="absolute -top-1 -right-2 bg-magenta w-4 h-4 rounded-full items-center justify-center">
          <Text className="text-bg text-[10px] font-bold">{totalItems}</Text>
        </View>
      ) : null}
    </View>
  );
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#16213E", borderTopColor: "#2A2A4A", borderTopWidth: 2 },
        tabBarActiveTintColor: "#00F5FF",
        tabBarInactiveTintColor: "#8B8B9E",
        tabBarLabelStyle: { fontFamily: "VT323", fontSize: 12 },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          title: "Keranjang",
          tabBarIcon: ({ color, size }) => <CartIcon color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}