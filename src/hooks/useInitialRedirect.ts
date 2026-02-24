import { useEffect } from "react";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { authClient } from "../lib/auth-client";

export default function useInitialRedirect(delayMs = 5000) {
  const { data: session } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const seen = await SecureStore.getItemAsync("hasSeenOnboarding");

        if (session?.user) {
          router.replace("/(app)/home");
          return;
        }

        if (!seen) {
          router.replace("/(auth)/login");
        } else {
          router.replace("/onboarding");
        }
      } catch (e) {
        router.replace("/(auth)/login");
      }
    }, delayMs);

    return () => clearTimeout(t);
  }, [router, session, delayMs]);
}
