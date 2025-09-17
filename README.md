# AlignTurtle - Expo + React Native (TypeScript) Starter

AlignTurtle — Frontend Internship Assignment

A small Expo + React Native (TypeScript) app built for the AlignTurtle internship assignment.
Implements class listing, filters, optimistic booking (with simulated failure + rollback), and a simple profile page persisted locally.

✅ Features

Expo + React Native + TypeScript

Loading state (simulated network delay)

Filters: Level (All / Beginner / Intermediate / Advanced) + Instructor

Class list with Quick Book (optimistic update) and simulated failure (15% chance) with rollback & alert

Profile screen with editable Name persisted using AsyncStorage

Clear, small codebase intended to be easy to review and run

## Quick start

1. Clone
   ```
   git clone https://github.com/Vivaswanth7/alignturtle-intern.git
   cd alignturtle-intern
   ```

2. Install dependencies:
   ```
   npx install
   ```
3.Install Expo-managed native dependencies:
   ```
   npx expo install react-native-gesture-handler react-native-reanimated react-native-safe-area-context @react-native-async-storage/async-storage

   ```
4.Start Metro Blunder:
   ```
   npx expo start

   ```
5.Open on your phone (fastest)

Install Expo Go on your phone (Play Store / App Store).

Make sure phone and laptop are on the same Wi-Fi network.

Scan the QR code shown in the Metro terminal or the browser page (or use Enter URL manually and paste the exp://... link).

Notes:
- Ensure `babel.config.js` contains the `react-native-reanimated/plugin` as the last plugin.
- If you hit reanimated errors, restart Metro with cache cleared: `npx expo start -c`.

6. Project Structure.)
/alignturtle-intern
├─ App.tsx
├─ package.json
├─ babel.config.js
├─ src/
│  ├─ api/mockApi.ts           # fetchClasses, simulateBooking (failureRate param)
│  ├─ data/mockClasses.ts      # sample classes + unique instructors
│  ├─ store/AppProvider.tsx    # Context: classes, filters, quickBook, profile persistence
│  ├─ screens/HomeScreen.tsx
│  ├─ screens/ProfileScreen.tsx
│  └─ components/ClassCard.tsx
└─ README.md
