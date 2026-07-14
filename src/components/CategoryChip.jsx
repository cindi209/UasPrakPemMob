import { Pressable, Text } from "react-native";

export default function CategoryChip({ label, isActive, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      className={`px-3 py-2 mr-2 border-2 ${isActive ? "bg-cyan border-cyan" : "bg-transparent border-borderRetro"}`}
    >
      <Text
        className={`font-retro text-sm ${isActive ? "text-bg" : "text-textMuted"}`}
      >
        {label.toUpperCase()}
      </Text>
    </Pressable>
  );
}