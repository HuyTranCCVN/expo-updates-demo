import { Text, View, ViewStyle } from "react-native";

export default function HomeScreen() {
  return (
    <View style={$container}>
      <Text>1234</Text>
    </View>
  );
}
const $container: ViewStyle = {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
};
