import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

const API_BASE = process.env.EXPO_PUBLIC_API_BASE_URL;

console.log("API Base URL:", API_BASE);
export const authClient = createAuthClient({
  baseURL: API_BASE,
  plugins: [
    expoClient({
      scheme: "sampleauth",
      storagePrefix: "sampleauth",
      storage: SecureStore,
    }),
  ],
});
