import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import useInitialRedirect from "../src/hooks/useInitialRedirect";

export default function Index() {
  useInitialRedirect(5000);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Reskyut</Text>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.waitText}>Loading…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  logo: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 16,
  },
  waitText: {
    marginTop: 12,
    color: "#666",
  },
});
