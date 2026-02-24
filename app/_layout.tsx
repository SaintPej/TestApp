import { Stack } from "expo-router";
import { authClient } from "../src/lib/auth-client";

export default function RootLayout() {
  const { data: session } = authClient.useSession();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session?.user}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>

      <Stack.Protected guard={!session?.user}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
    </Stack>
  );
}
