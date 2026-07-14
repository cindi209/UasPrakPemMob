import { View, Text, ActivityIndicator } from "react-native";

export default function LoadingState({ message = "LOADING..." }) {
  return (
    <View className="flex-1 items-center justify-center bg-bg py-10">
      <ActivityIndicator size="large" color="#00F5FF" />
      <Text className="font-pixel text-cyan text-xs mt-4">{message}</Text>
    </View>
  );
}