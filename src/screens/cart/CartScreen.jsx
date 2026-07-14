import { View, Text, FlatList, Image, Pressable } from "react-native";
import { useCart } from "../../context/CartContext";
import CustomButton from "../../components/CustomButton";
import EmptyState from "../../components/EmptyState";

export default function CartScreen() {
  const { items, removeFromCart, clearCart, totalItems } = useCart();

  if (items.length === 0) {
    return <EmptyState message="KERANJANG MASIH KOSONG" />;
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <View className="flex-1 bg-bg px-4 pt-4">
      <Text className="font-pixel text-cyan text-lg mb-4">KERANJANG ({totalItems})</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        contentContainerClassName="pb-4"
        renderItem={({ item }) => (
          <View className="flex-row bg-surface border-2 border-borderRetro mb-3 p-2">
            <Image source={{ uri: item.thumbnail }} className="w-16 h-16 bg-bg" resizeMode="cover" />
            <View className="flex-1 ml-3 justify-center">
              <Text numberOfLines={1} className="font-retro text-textMain text-base">
                {item.title}
              </Text>
              <Text className="font-pixel text-cyan text-xs mt-1">${item.price}</Text>
            </View>
            <Pressable onPress={() => removeFromCart(item.id)} className="justify-center px-2">
              <Text className="font-pixel text-danger text-xs">HAPUS</Text>
            </Pressable>
          </View>
        )}
      />

      <View className="border-t-2 border-borderRetro pt-4 pb-2">
        <View className="flex-row justify-between mb-4">
          <Text className="font-retro text-textMain text-xl">TOTAL</Text>
          <Text className="font-pixel text-cyan text-lg">${totalPrice.toFixed(2)}</Text>
        </View>
        <CustomButton title="KOSONGKAN KERANJANG" onPress={clearCart} variant="outline" />
      </View>
    </View>
  );
}