import { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../context/AuthContext";
import { validateLoginForm } from "../../utils/validators";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  function handleLogin() {
    const formErrors = validateLoginForm({ email, password });
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      const nameFromEmail = email.split("@")[0];
      login({
        name: nameFromEmail,
        email: email,
      });
    }
  }

  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="flex-grow items-center justify-center px-6">
      <Text className="font-pixel text-cyan text-2xl mb-1">KAMPUS</Text>
      <Text className="font-pixel text-magenta text-2xl mb-8">MARKET</Text>

      <View className="w-full">
        <CustomInput
          label="EMAIL"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          placeholder="nama@email.com"
        />
        <CustomInput
          label="PASSWORD"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          secureTextEntry
          placeholder="••••••"
        />
      </View>

      <View className="w-full mt-4">
        <CustomButton title="LOGIN" onPress={handleLogin} variant="primary" />
      </View>

      <Pressable onPress={() => navigation.navigate("Register")} className="mt-6">
        <Text className="font-retro text-textMuted text-lg">
          Belum punya akun? <Text className="text-cyan">Daftar di sini</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}