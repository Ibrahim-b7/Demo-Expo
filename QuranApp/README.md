# Quran App

A beautiful and modern Islamic app built with Expo and React Native.

## Features

- **Home Screen**: Welcome dashboard with quick actions and daily reflection
- **Quran Screen**: Browse and search through Surahs with beautiful UI
- **Prayer Screen**: Prayer times display with live clock and dhikr counter
- **Profile Screen**: User profile with reading progress and app settings

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- Expo CLI
- Expo Go app on your phone (for testing)

### Installation

1. Navigate to the project directory:
   ```bash
   cd QuranApp
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Scan the QR code with Expo Go app on your phone or run on simulator:
   - For Android: `npm run android`
   - For iOS: `npm run ios` (requires macOS)
   - For Web: `npm run web`

## Project Structure

```
QuranApp/
├── App.tsx                 # Main app component with navigation
├── src/
│   ├── screens/           # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── QuranScreen.tsx
│   │   ├── PrayerScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── components/        # Reusable components
│   │   └── Card.tsx
│   └── styles/           # Style definitions
│       └── colors.ts
└── assets/               # Images and fonts
```

## Technologies Used

- **Expo**: React Native development platform
- **React Navigation**: Navigation library
- **TypeScript**: Type safety
- **Expo Vector Icons**: Beautiful icons
- **Expo Linear Gradient**: Gradient backgrounds

## Customization

- Modify colors in `src/styles/colors.ts`
- Add new screens in `src/screens/`
- Create reusable components in `src/components/`
- Update prayer times and Islamic content as needed

## Next Steps

- Add actual Quran text and translations
- Implement prayer time calculations based on location
- Add audio recitation features
- Implement user authentication and progress tracking
- Add more Islamic features (Qibla direction, Islamic calendar, etc.)

Enjoy building your Islamic app! 🕌