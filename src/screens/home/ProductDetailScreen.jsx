import { useState, useEffect } from "react";
import { View, Text, ScrollView, Image, FlatList } from "react-native";
import { fetchProductById } from "../../services/api";
import { useCart } from "../../context/CartContext";
import CustomButton from "../../components/CustomButton";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

export default function ProductDetailScreen({ route }) {
  const { productId } = route.params;
  const { addToCart, isInCart } = useCart();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    loadProduct();
  }, [productId]);

  async function loadProduct() {
    setStatus("loading");
    const result = await fetchProductById(productId);
    if (result.success) {
      setProduct(result.data);
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "loading") {
    return <LoadingState message="MEMUAT DETAIL..." />;
  }

  if (status === "error" || !product) {
    return <EmptyState message="GAGAL MEMUAT PRODUK" isError onRetry={loadProduct} />;
  }

  const alreadyInCart = isInCart(product.id);

  return (
    <ScrollView className="flex-1 bg-bg">
      <FlatList
        data={product.images && product.images.length > 0 ? product.images : [product.thumbnail]}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} className="w-screen h-64 bg-surface" resizeMode="cover" />
        )}
      />

      <View className="p-4">
        <Text className="font-pixel text-textMain text-base mb-2">{product.title}</Text>
        <Text className="font-pixel text-cyan text-xl mb-4">${product.price}</Text>

        <View className="flex-row items-center mb-4">
          <Text className="font-retro text-success text-lg mr-4">★ {product.rating}</Text>
          <Text className="font-retro text-textMuted text-lg">Stok: {product.stock}</Text>
        </View>

        <View className="border-2 border-borderRetro px-3 py-1 self-start mb-4">
          <Text className="font-retro text-textMuted text-base">{product.category.toUpperCase()}</Text>
        </View>

        <Text className="font-retro text-textMain text-lg leading-6 mb-6">
          {product.description}
        </Text>

        <CustomButton
          title={alreadyInCart ? "SUDAH DI KERANJANG" : "TAMBAH KE KERANJANG"}
          onPress={() => addToCart(product)}
          variant={alreadyInCart ? "outline" : "secondary"}
          disabled={alreadyInCart}
        />
      </View>
    </ScrollView>
  );
}