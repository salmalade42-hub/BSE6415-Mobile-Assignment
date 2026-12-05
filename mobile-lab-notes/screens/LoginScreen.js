import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { login, register } from "../api/auth";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(action) {
    setError("");
    setBusy(true);
    try {
      await action(email.trim(), password);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View className="flex-1 bg-gray-100 px-6 justify-center">
      <Text className="text-4xl font-bold text-gray-900">My Notes</Text>
      <Text className="text-gray-500 mt-1 mb-8">Log in to see your notes</Text>
      <TextInput
        className="bg-white rounded-xl px-4 py-3 text-base mb-3"
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        className="bg-white rounded-xl px-4 py-3 text-base mb-3"
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {error ? <Text className="text-red-600 mb-3">{error}</Text> : null}
      <Pressable
        className="bg-green-600 rounded-xl py-4 items-center"
        disabled={busy}
        onPress={() => submit(login)}
      >
        <Text className="text-white font-semibold text-base">
          {busy ? "Please wait..." : "Log in"}
        </Text>
      </Pressable>
      <Pressable
        className="py-3 items-center mt-2"
        disabled={busy}
        onPress={() => submit(register)}
      >
        <Text className="text-green-700 font-medium">Create account</Text>
      </Pressable>
    </View>
  );
}