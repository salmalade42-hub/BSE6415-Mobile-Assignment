import { View, Text, Pressable } from "react-native";

export default function NoteItem({ title, done, onPress, onLongPress }) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      className="bg-white border border-gray-200 rounded-xl px-4 py-3 mb-2 flex-row items-center"
    >
      <View
        className={`w-4 h-4 rounded-full mr-3 ${
          done ? "bg-green-600" : "border border-gray-400"
        }`}
      />
      <Text
        className={`text-base flex-1 ${
          done ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {title}
      </Text>
    </Pressable>
  );
}