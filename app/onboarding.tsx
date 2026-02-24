import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { authClient } from "../src/lib/auth-client";

const PAGES = [
  {
    title: "Welcome to Reskyut",
    text: "Find your perfect companion — adopt, don't shop.",
  },
  {
    title: "Meet Adoptable Pets",
    text: "Browse profiles, see photos and stories, and learn about each pet's personality.",
  },
  {
    title: "Bring One Home",
    text: "We'll guide you through adoption steps, local shelters, and what to expect.",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);

  function next() {
    if (index < PAGES.length - 1) setIndex((i) => i + 1);
  }

  function prev() {
    if (index > 0) setIndex((i) => i - 1);
  }

  async function finish() {
    setSaving(true);
    try {
      await SecureStore.setItemAsync("hasSeenOnboarding", "true");
      router.replace(session?.user ? "/(app)/home" : "/(auth)/login");
    } catch (e) {
      // ignore and fallback
      router.replace(session?.user ? "/(app)/home" : "/(auth)/login");
    } finally {
      setSaving(false);
    }
  }

  const page = PAGES[index];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{page.title}</Text>
      <Text style={styles.subtitle}>{page.text}</Text>

      <View style={styles.controls}>
        {index > 0 ? (
          <TouchableOpacity style={styles.controlButton} onPress={prev}>
            <Text style={styles.controlText}>Back</Text>
          </TouchableOpacity>
        ) : null}

        {index < PAGES.length - 1 ? (
          <TouchableOpacity style={styles.controlButton} onPress={next}>
            <Text style={styles.controlText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, saving && styles.buttonDisabled]}
            onPress={finish}
            disabled={saving}
          >
            <Text style={styles.buttonText}>
              {saving ? "Please wait..." : "Go to Login"}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.pager}>
        {PAGES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  controlButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#e9ecef",
    marginHorizontal: 8,
  },
  controlText: {
    color: "#333",
    fontSize: 14,
  },
  button: {
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  pager: {
    flexDirection: "row",
    marginTop: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ddd",
    marginHorizontal: 6,
  },
  dotActive: {
    backgroundColor: "#007AFF",
  },
});
