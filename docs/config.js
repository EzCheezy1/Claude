// Firebase web config for Spot Me. These values identify the project; they are not secrets.
// Access is controlled by the Firestore rules in firestore.rules.
// Leave apiKey empty to run without sync (workouts save on this device only).
window.SPOTME_FIREBASE = {
  apiKey: "AIzaSyDzljYoBk8GiU99QLqvIRt2Dw1hTg0EUnQ",
  authDomain: "spotme-f2572.firebaseapp.com",
  projectId: "spotme-f2572",
  appId: "1:138033912853:web:b8a47c91a8b48306bcc21c",
  // Gemini models for photo calorie estimates (Firebase → AI Logic), tried in order.
  // Each has its own free daily limit; when one runs out the app moves to the next.
  // Remove or replace any that Google retires.
  aiModels: ["gemini-3.8-flash", "gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"],
};
