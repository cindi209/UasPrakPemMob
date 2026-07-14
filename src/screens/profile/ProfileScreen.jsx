import { View, Text, ScrollView, Pressable } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import CustomButton from "../../components/CustomButton";

function MenuItem({ label, value }) {
  return (
    <Pressable className="flex-row justify-between items-center py-3 border-b border-borderRetro">
      <Text className="font-retro text-textMain text-lg">{label}</Text>
      {value ? (
        <Text className="font-retro text-textMuted text-base">{value}</Text>
      ) : (
        <Text className="font-pixel text-magenta text-xs">{">"}</Text>
      )}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { totalItems, items } = useCart();

  return (
    <ScrollView
      className="flex-1 bg-bg"
      contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 40, paddingBottom: 40 }}
    >
      <View className="items-center mb-8">
        <View className="w-24 h-24 bg-surface border-2 border-cyan items-center justify-center mb-4">
          <Text className="font-pixel text-cyan text-2xl">
            {user?.name?.charAt(0).toUpperCase() || "?"}
          </Text>
        </View>

        <Text className="font-pixel text-textMain text-base mb-1">{user?.name}</Text>
        <Text className="font-retro text-textMuted text-lg">{user?.email}</Text>
      </View>

      <View className="flex-row mb-8" style={{ gap: 12 }}>
        <View className="flex-1 bg-surface border-2 border-borderRetro items-center py-4">
          <Text className="font-pixel text-success text-lg mb-1">{totalItems}</Text>
          <Text className="font-retro text-textMuted text-base">Item Keranjang</Text>
        </View>
        <View className="flex-1 bg-surface border-2 border-borderRetro items-center py-4">
          <Text className="font-pixel text-warning text-lg mb-1">{items?.length || 0}</Text>
          <Text className="font-retro text-textMuted text-base">Produk Berbeda</Text>
        </View>
      </View>

      <Text className="font-pixel text-textMuted text-xs mb-3">AKUN</Text>
      <View className="w-full bg-surface border-2 border-borderRetro px-4 mb-8">
        <MenuItem label="Nama" value={user?.name} />
        <MenuItem label="Email" value={user?.email} />
      </View>

      <Text className="font-pixel text-textMuted text-xs mb-3">APLIKASI</Text>
      <View className="w-full bg-surface border-2 border-borderRetro px-4 mb-8">
        <MenuItem label="Tentang KampusMarket" />
        <MenuItem label="Bantuan" />
        <MenuItem label="Versi" value="1.0.0" />
      </View>

      <View className="w-full">
        <CustomButton title="LOGOUT" onPress={logout} variant="secondary" />
      </View>
    </ScrollView>
  );
}