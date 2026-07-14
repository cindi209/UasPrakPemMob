import { View, Text } from "react-native";
import CustomButton from "./CustomButton";

export default function EmptyState({ message = "TIDAK ADA DATA", isError = false, onRetry }) {
  return (
    <View className="flex-1 items-center justify-center bg-bg py-10 px-6">
      <Text className="font-pixel text-3xl mb-4">
        {isError ? "✕" : "○"}
      </Text>
      <Text className={`font-pixel text-xs text-center ${isError ? "text-danger" : "text-textMuted"}`}>
        {message}
      </Text>
      {isError && onRetry ? (
        <View className="mt-6">
          <CustomButton title="COBA LAGI" onPress={onRetry} variant="outline" />
        </View>
      ) : null}
    </View>
  );
}