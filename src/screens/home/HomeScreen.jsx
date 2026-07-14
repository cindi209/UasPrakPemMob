import { View, Text, TextInput, FlatList } from "react-native";
import { useProducts } from "../../hooks/useProducts";
import ProductCard from "../../components/ProductCard";
import CategoryChip from "../../components/CategoryChip";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

export default function HomeScreen({ navigation }) {
  const {
    products,
    categories,
    status,
    errorMessage,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    retry,
  } = useProducts();

  if (status === "loading") {
    return <LoadingState message="MEMUAT PRODUK..." />;
  }

  if (status === "error") {
    return (
      <EmptyState
        message={errorMessage || "GAGAL MEMUAT PRODUK"}
        isError
        onRetry={retry}
      />
    );
  }

  return (
    <View className="flex-1 bg-bg px-4 pt-4">
      <Text className="font-pixel text-cyan text-lg mb-4">KAMPUSMARKET</Text>

      <TextInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Cari produk..."
        placeholderTextColor="#8B8B9E"
        className="bg-surface text-textMain font-retro text-lg px-4 py-3 border-2 border-borderRetro mb-4"
      />

      <FlatList
        data={[{ slug: "all", name: "Semua" }, ...categories]}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.slug}
        renderItem={({ item }) => (
          <CategoryChip
            label={item.name}
            isActive={selectedCategory === item.slug}
            onPress={() => setSelectedCategory(item.slug === "all" ? "all" : item.slug)}
          />
        )}
        className="mb-4 flex-grow-0"
      />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperClassName="justify-between"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-4"
        ListEmptyComponent={<EmptyState message="PRODUK TIDAK DITEMUKAN" />}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
          />
        )}
      />
    </View>
  );
}