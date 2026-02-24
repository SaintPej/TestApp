import { authClient } from "../lib/auth-client";

// Re-export authClient methods for convenience
export { authClient };

// Sign up with email & password
export async function signUp(name: string, email: string, password: string) {
  const { data, error } = await authClient.signUp.email({
    name,
    email,
    password,
  });
  if (error) throw new Error(error.message ?? "Sign up failed");
  return data;
}

// Sign in with email & password
export async function signIn(email: string, password: string) {
  const { data, error } = await authClient.signIn.email({
    email,
    password,
  });
  if (error) throw new Error(error.message ?? "Login failed");
  return data;
}

// Sign in with Google (opens browser-based OAuth)
export async function signInWithGoogle() {
  const { data, error } = await authClient.signIn.social({
    provider: "google",
    callbackURL: "/",
  });
  if (error) throw new Error(error.message ?? "Google login failed");
  return data;
}

// Sign out
export async function signOut() {
  await authClient.signOut();
}

// Helper to make authenticated requests using the cookie from auth client
export async function authenticatedFetch(url: string, options: RequestInit = {}) {
  const cookies = authClient.getCookie();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (cookies) {
    headers["Cookie"] = cookies;
  }
  return fetch(url, {
    ...options,
    headers,
    credentials: "omit",
  });
}

