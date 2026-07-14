import { Pressable, Text } from "react-native";

export default function CustomButton({ title, onPress, variant = "primary", disabled = false }) {
  const variantStyles = {
    primary: "bg-cyan border-b-4 border-cyan/50",
    secondary: "bg-magenta border-b-4 border-magenta/50",
    outline: "bg-transparent border-2 border-cyan",
  };

  const textStyles = {
    primary: "text-bg",
    secondary: "text-bg",
    outline: "text-cyan",
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`px-6 py-3 items-center justify-center ${variantStyles[variant]} ${disabled ? "opacity-40" : ""}`}
    >
      <Text className={`font-pixel text-xs ${textStyles[variant]}`}>{title}</Text>
    </Pressable>
  );
}