import { View, TextInput, Text } from "react-native";

export default function CustomInput({ label, value, onChangeText, error, secureTextEntry = false, keyboardType = "default", placeholder = "" }) {
  return (
    <View className="mb-4 w-full">
      <Text className="font-retro text-textMain text-lg mb-1">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        placeholder={placeholder}
        placeholderTextColor="#8B8B9E"
        className={`bg-surface text-textMain font-retro text-lg px-4 py-3 border-2 ${error ? "border-danger" : "border-borderRetro"}`}
      />
      {error ? <Text className="font-retro text-danger text-sm mt-1">{error}</Text> : null}
    </View>
  );
}