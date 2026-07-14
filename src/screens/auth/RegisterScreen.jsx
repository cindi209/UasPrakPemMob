import { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import CustomInput from "../../components/CustomInput";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../context/AuthContext";
import { validateRegisterForm } from "../../utils/validators";

export default function RegisterScreen({ navigation }) {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  function handleRegister() {
    const formErrors = validateRegisterForm({ name, email, password });
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      login({
        name: name,
        email: email,
      });
    }
  }

  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="flex-grow items-center justify-center px-6">
      <Text className="font-pixel text-cyan text-2xl mb-1">DAFTAR</Text>
      <Text className="font-pixel text-magenta text-2xl mb-8">AKUN</Text>

      <View className="w-full">
        <CustomInput
          label="NAMA"
          value={name}
          onChangeText={setName}
          error={errors.name}
          placeholder="Nama lengkap"
        />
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
        <CustomButton title="DAFTAR" onPress={handleRegister} variant="primary" />
      </View>

      <Pressable onPress={() => navigation.navigate("Login")} className="mt-6">
        <Text className="font-retro text-textMuted text-lg">
          Sudah punya akun? <Text className="text-cyan">Login di sini</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}