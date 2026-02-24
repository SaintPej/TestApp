import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { authClient, signOut } from "../../src/store/authStore";
import Screen from "../../src/components/Screen";

export default function HomeScreen() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  async function handleLogout() {
    await signOut();
  }

  if (isPending) {
    return (
      <Screen style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || "?"}
            </Text>
          </View>

          <Text style={styles.greeting}>
            Hi, {user?.name || "there"}!
          </Text>
          <Text style={styles.email}>{user?.email}</Text>

          {user?.emailVerified && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>✓ Email Verified</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: "#f8f9fa",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    color: "#666",
    marginBottom: 12,
  },
  badge: {
    backgroundColor: "#d4edda",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  badgeText: {
    color: "#155724",
    fontSize: 13,
    fontWeight: "500",
  },
  logoutButton: {
    height: 50,
    borderRadius: 10,
    backgroundColor: "#dc3545",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
