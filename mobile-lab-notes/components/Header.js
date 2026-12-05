import { View, Text, TouchableOpacity } from "react-native";

export default function Header({ count, onLogout }) {
  return (
    <View className="mb-4 flex-row items-center justify-between">
      <View>
        <Text className="text-3xl font-bold">
          My Notes
        </Text>

        <Text style={{ color: count > 0 ? "green" : "gray" }}>
          {count} notes
        </Text>
      </View>

      {onLogout ? (
        <TouchableOpacity
          onPress={onLogout}
          className="rounded-lg bg-red-500 px-3 py-2"
        >
          <Text className="font-semibold text-white">Log out</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}