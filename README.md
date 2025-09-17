# AlignTurtle - Expo + React Native (TypeScript) Starter

## Quick start

1. Install dependencies:
   ```
   npm install
   npx expo install react-native-gesture-handler react-native-reanimated react-native-safe-area-context @react-native-async-storage/async-storage
   ```

2. Run the app:
   ```
   npx expo start
   ```

Notes:
- Ensure `babel.config.js` contains the `react-native-reanimated/plugin` as the last plugin.
- If you hit reanimated errors, restart Metro with cache cleared: `npx expo start -c`.
