// Firebase web config for Spot Me. These values identify the project; they are not secrets.
// Access is controlled by the Firestore rules in firestore.rules.
// Leave apiKey empty to run without sync (workouts save on this device only).
window.SPOTME_FIREBASE = {
  apiKey: "AIzaSyDzljYoBk8GiU99QLqvIRt2Dw1hTg0EUnQ",
  authDomain: "spotme-f2572.firebaseapp.com",
  projectId: "spotme-f2572",
  appId: "1:138033912853:web:b8a47c91a8b48306bcc21c",
  // Gemini model for photo calorie estimates (Firebase → AI Logic). Change this if Google retires it.
  aiModel: "gemini-2.5-flash",
};
