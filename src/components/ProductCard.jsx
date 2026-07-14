import { Pressable, View, Text, Image } from "react-native";

export default function ProductCard({ product, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-surface border-2 border-borderRetro w-[48%] mb-4 overflow-hidden"
    >
      <Image
        source={{ uri: product.thumbnail }}
        className="w-full h-32 bg-bg"
        resizeMode="cover"
      />
      <View className="p-2">
        <Text numberOfLines={1} className="font-retro text-textMain text-base">
          {product.title}
        </Text>
        <Text className="font-pixel text-cyan text-xs mt-2">
          ${product.price}
        </Text>
        <View className="flex-row items-center justify-between mt-2">
          <Text className="font-retro text-textMuted text-sm">
            {product.category}
          </Text>
          <Text className="font-retro text-success text-sm">
            ★ {product.rating}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}