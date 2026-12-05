import { Text } from "react-native";

export default function Footer({ message }) {
  return (
    <Text style={{
      color: "gray",
      fontSize: 12,
      textAlign: "center",
      marginTop: 10
    }}>
      {message}
    </Text>
  );
}