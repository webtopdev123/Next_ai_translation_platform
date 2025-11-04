// lib/firebaseClient.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider, FacebookAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
};

export const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export const facebookProvider = new FacebookAuthProvider();

// These functions are now just helpers for Google authentication
// The actual authentication and cookie handling is done in AuthContext
export async function googleSignupAndExchange() {
  // 1) Client signs in with Google on Firebase
  const cred = await signInWithPopup(auth, googleProvider);
  const idToken = await cred.user.getIdToken(/* forceRefresh */ true);

  // 2) Send ID token to FastAPI to mint a secure session cookie
  const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + "/auth/sign_up", {
    method: "POST",
    credentials: "include", // IMPORTANT for cookies
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken, days: 7 }),
  });
  
  if (!res.ok) {
    throw new Error("Session signup failed");
  }
  
  const responseData = await res.json();
  console.log("-------Google signup res--------", responseData);
  
  // Return the user data from the backend response
  return responseData.user;
}

export async function googleLoginAndExchange() {
  // 1) Client signs in with Google on Firebase
  const cred = await signInWithPopup(auth, googleProvider);
  const idToken = await cred.user.getIdToken(/* forceRefresh */ true);

  // 2) Send ID token to FastAPI to mint a secure session cookie
  const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + "/auth/login", {
    method: "POST",
    credentials: "include", // IMPORTANT for cookies
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken, days: 7 }),
  });
  
  if (!res.ok) {
    throw new Error("Session login failed");
  }
  
  const responseData = await res.json();
  console.log("-------Google login res--------", responseData);
  
  // Return the user data from the backend response
  return responseData.user;
}
