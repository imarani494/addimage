# MyApp — React Native Image Gallery

A full-featured React Native image gallery app with local authentication, dark mode, favorites, and image downloads. No backend required — everything runs offline using AsyncStorage.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
  - [How to Take & Add Screenshots](#how-to-take--add-screenshots)
  - [Method 1 — Android Emulator (Recommended)](#method-1--android-emulator-recommended)
  - [Method 2 — Physical Android Device](#method-2--physical-android-device)
  - [Method 3 — ADB Command Line](#method-3--adb-command-line)
  - [Adding Screenshots to README](#adding-screenshots-to-readme)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Navigation Structure](#navigation-structure)
- [State Management](#state-management)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Available Scripts](#available-scripts)
- [Dependencies](#dependencies)
- [Configuration](#configuration)
- [Architecture Notes](#architecture-notes)

---

## Overview

MyApp lets users register, log in, and browse a curated gallery of photos fetched from the [Picsum Photos API](https://picsum.photos). Users can search and filter images by author name, mark favorites, view full image details, and download images to their device. The app supports both light and dark themes.

---

## Features

- **Authentication** — Register and login with local storage (no server needed)
- **Image Gallery** — 2-column grid with infinite scroll and pull-to-refresh
- **Search** — Debounced (400ms) live search by author name
- **Filter** — Filter authors A–M or N–Z
- **Favorites** — Per-user favorites with badge counter on tab bar
- **Image Details** — Full-screen view with metadata, favorite toggle, and download
- **Image Download** — Downloads to device gallery via Android Download Manager
- **Profile Management** — Edit name, mobile, address, city, gender, and avatar
- **Avatar Picker** — Choose from 6 predefined Pravatar avatars
- **Dark / Light Theme** — Toggleable from Home header and Profile screen
- **Session Persistence** — Auto-restores login session on app launch

---

## Screenshots

> Screenshots are stored in `assets/screenshots/`. Follow the steps below to capture and add them.

### App Screens Preview

| Login | Register | Home (Gallery) |
|:---:|:---:|:---:|
| ![Login](assets/screenshots/login.png) | ![Register](assets/screenshots/register.png) | ![Home](assets/screenshots/home.png) |

| Favorites | Profile | Image Details |
|:---:|:---:|:---:|
| ![Favorites](assets/screenshots/favorites.png) | ![Profile](assets/screenshots/profile.png) | ![Image Details](assets/screenshots/image_details.png) |

| Home Dark Mode | Profile Dark Mode |
|:---:|:---:|
| ![Home Dark](assets/screenshots/home_dark.png) | ![Profile Dark](assets/screenshots/profile_dark.png) |

> **Note:** If images show as broken, follow the steps below to capture and save screenshots into `assets/screenshots/`.

---

### How to Take & Add Screenshots

Screenshots folder is already created at:
```
MyApp/
└── assets/
    └── screenshots/       ← save all .png files here
```

---

### Method 1 — Android Emulator (Recommended)

This is the easiest method if you are running the app on Android Studio Emulator.

**Step 1** — Start the app on emulator:
```bash
npm start
# in a new terminal:
npm run android
```

**Step 2** — Navigate to the screen you want to capture (e.g., Login screen).

**Step 3** — Take the screenshot using one of these options:

- **Option A — Emulator Side Panel:** Click the **camera icon** 📷 in the emulator toolbar on the right side. It auto-saves the screenshot.

- **Option B — Keyboard Shortcut:**
  - Windows: `Ctrl + S` inside the emulator window

- **Option C — Android Studio Device Manager:** Open `View → Tool Windows → Device Manager`, select your emulator, click the **screenshot button**.

**Step 4** — The screenshot saves to your Desktop or `C:\Users\<YourName>\Pictures\` by default.

**Step 5** — Rename the file according to the screen:

| Screen | File Name to Use |
|---|---|
| Login screen | `login.png` |
| Register screen | `register.png` |
| Home / Gallery screen | `home.png` |
| Favorites screen | `favorites.png` |
| Profile screen | `profile.png` |
| Image Details screen | `image_details.png` |
| Home in dark mode | `home_dark.png` |
| Profile in dark mode | `profile_dark.png` |

**Step 6** — Copy/move the renamed `.png` files into:
```
c:\Users\IndiaN\Desktop\assi\MyApp\assets\screenshots\
```

---

### Method 2 — Physical Android Device

**Step 1** — Connect your phone via USB and enable **USB Debugging**:
- Go to `Settings → About Phone → tap Build Number 7 times`
- Then go to `Settings → Developer Options → enable USB Debugging`

**Step 2** — Run the app:
```bash
npm run android
```

**Step 3** — Navigate to the desired screen on your phone.

**Step 4** — Take a screenshot on your phone:
- **Most Android phones:** Press `Volume Down + Power` button simultaneously
- Screenshot saves to your phone's gallery (`DCIM/Screenshots/`)

**Step 5** — Transfer screenshots to your PC:
- Connect phone via USB → Open File Explorer → `This PC → [Your Phone] → DCIM → Screenshots`
- Copy the screenshots to `MyApp/assets/screenshots/`

**Step 6** — Rename files as shown in the table above (e.g., `login.png`, `home.png`).

---

### Method 3 — ADB Command Line

If you have ADB set up, this method captures screenshots directly to your PC without any manual file transfer.

**Step 1** — Make sure ADB is installed. Check with:
```bash
adb version
```
If not installed, it comes with Android Studio at:
`C:\Users\<YourName>\AppData\Local\Android\Sdk\platform-tools\`

**Step 2** — Connect device/start emulator and verify it's detected:
```bash
adb devices
# should show: emulator-5554   device
```

**Step 3** — Capture a screenshot directly to your PC. Run this command for each screen:

```bash
# Login Screen
adb exec-out screencap -p > assets/screenshots/login.png

# Register Screen
adb exec-out screencap -p > assets/screenshots/register.png

# Home Screen
adb exec-out screencap -p > assets/screenshots/home.png

# Favorites Screen
adb exec-out screencap -p > assets/screenshots/favorites.png

# Profile Screen
adb exec-out screencap -p > assets/screenshots/profile.png

# Image Details Screen
adb exec-out screencap -p > assets/screenshots/image_details.png

# Home Dark Mode
adb exec-out screencap -p > assets/screenshots/home_dark.png

# Profile Dark Mode
adb exec-out screencap -p > assets/screenshots/profile_dark.png
```

> Run each command **after** navigating to that screen on the device/emulator.

---

### Adding Screenshots to README

Once all `.png` files are saved in `assets/screenshots/`, the images in the [Screenshots section above](#screenshots) will automatically display correctly on GitHub or any Markdown viewer.

**Verify your folder looks like this:**
```
assets/
└── screenshots/
    ├── login.png
    ├── register.png
    ├── home.png
    ├── favorites.png
    ├── profile.png
    ├── image_details.png
    ├── home_dark.png
    └── profile_dark.png
```

**Markdown syntax used** (for reference):
```markdown
![Login](assets/screenshots/login.png)
![Home](assets/screenshots/home.png)
```

**To resize images in README** (optional, for consistent table layout):
```markdown
<img src="assets/screenshots/login.png" width="250" alt="Login Screen" />
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.86.0 |
| Language | TypeScript 5.8.3 |
| UI Library | React 19.2.3 |
| State Management | Redux Toolkit 2.12.0 + React-Redux 9.3.0 |
| Navigation | React Navigation 7 (Native Stack + Bottom Tabs) |
| HTTP Client | Axios 1.18.1 |
| Local Storage | @react-native-async-storage/async-storage 3.1.1 |
| File Download | react-native-blob-util 0.24.10 |
| Icons | react-native-vector-icons 10.3.0 |
| Safe Area | react-native-safe-area-context 5.8.0 |
| Screen Transitions | react-native-screens 4.26.2 |
| Linting | ESLint + @react-native config |
| Formatting | Prettier 2.8.8 |
| Testing | Jest 29 + react-test-renderer |
| Android | Kotlin, New Architecture (Fabric) enabled |
| Node | >= 22.11.0 |

---

## Project Structure

```
MyApp/
├── android/                    # Android native project
├── assets/
│   └── screenshots/            # App screenshots for README
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── AppButton.tsx
│   │   ├── AppInput.tsx
│   │   ├── AvatarPicker.tsx
│   │   ├── CityDropdown.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FilterBar.tsx
│   │   ├── ImageCard.tsx
│   │   ├── LoadingOverlay.tsx
│   │   ├── RadioGroup.tsx
│   │   └── SearchBar.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useDebounce.ts      # 400ms debounce for search
│   │   ├── useGalleryFilter.ts # Client-side filter/pagination logic
│   │   └── useTheme.ts         # Returns current light/dark theme object
│   ├── navigation/             # Navigation setup
│   │   ├── RootNavigator.tsx   # Root stack (Auth vs Main)
│   │   ├── AuthNavigator.tsx   # Login + Register stack
│   │   └── MainTabNavigator.tsx# Home / Favorites / Profile tabs
│   ├── redux/                  # Redux store and slices
│   │   ├── store.ts
│   │   ├── hooks.ts
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       ├── gallerySlice.ts
│   │       └── themeSlice.ts
│   ├── screens/                # App screens
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── FavoritesScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── ImageDetailsScreen.tsx
│   ├── services/               # API and storage services
│   │   ├── api.ts              # Axios client for Picsum API
│   │   └── storage.ts          # AsyncStorage CRUD helpers
│   ├── types/
│   │   └── index.ts            # All TypeScript interfaces and types
│   └── utils/
│       ├── constants.ts        # STORAGE_KEYS, CITIES, AVATARS, API_BASE
│       ├── theme.ts            # lightTheme and darkTheme objects
│       └── validation.ts       # Form validators
├── App.tsx                     # Entry point — Redux Provider + Navigation
├── package.json
├── tsconfig.json
├── .eslintrc.js
└── .prettierrc.js
```

---

## Navigation Structure

```
App
└── NavigationContainer
    └── RootNavigator (NativeStack)
        ├── [unauthenticated]
        │   └── Auth → AuthNavigator (NativeStack)
        │       ├── Login
        │       └── Register
        └── [authenticated]
            ├── Main → MainTabNavigator (BottomTabs)
            │   ├── Home      🏠  (Gallery)
            │   ├── Favorites ♥  (with badge count)
            │   └── Profile   👤
            └── ImageDetails  (stack screen, header visible)
```

On app launch, `RootNavigator` dispatches `restoreSession()` and shows a loading overlay until the session check completes. Then it renders the Auth or Main flow based on authentication state.

---

## State Management

The Redux store has three slices:

### `authSlice`
Manages user authentication and profile.

| Thunk | Description |
|---|---|
| `registerUser` | Validates and saves new user to AsyncStorage |
| `loginUser` | Verifies credentials, sets current user |
| `restoreSession` | Reloads session on app start |
| `updateProfile` | Updates user profile fields in storage |
| `logoutUser` | Clears session and resets auth state |

**State shape:** `{ currentUser, isAuthenticated, isLoading, error }`

> Note: Passwords are encoded with `btoa()` — suitable for assignment/demo purposes only, not for production.

---

### `gallerySlice`
Manages image fetching, filtering, pagination, and favorites.

| Thunk | Description |
|---|---|
| `loadImages` | Fetches next page of images from API |
| `refreshImages` | Resets and re-fetches from page 1 |
| `loadFavorites` | Loads per-user favorites from AsyncStorage |
| `toggleFavorite` | Adds or removes an image from favorites |

**State shape:** `{ images, favorites, isLoading, isRefreshing, isFetchingMore, error, searchQuery, filter, currentPage, hasMore }`

> The app fetches up to 100 images total and paginates client-side with a page size of 10.

---

### `themeSlice`
Manages dark/light mode.

| Action | Description |
|---|---|
| `toggleTheme` | Flips between light and dark |
| `setDark(bool)` | Sets theme explicitly |

---

## Getting Started

### Prerequisites

- **Node.js** >= 22.11.0
- **Java** JDK 17 (for Android)
- **Android Studio** with Android SDK (API 33+ recommended)
- **React Native CLI** — `npm install -g react-native-cli`
- A physical Android device or emulator running Android 8.0+

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd MyApp

# 2. Install JS dependencies
npm install

# 3. Clean Android build (first time setup)
cd android && ./gradlew clean && cd ..
```

### Running the App

**Start the Metro bundler:**
```bash
npm start
```

**Run on Android (in a separate terminal):**
```bash
npm run android
```

**Run on iOS (macOS only):**
```bash
npm run ios
```

---

## Available Scripts

| Script | Description |
|---|---|
| `npm start` | Start the Metro JS bundler |
| `npm run android` | Build and run on Android device/emulator |
| `npm run ios` | Build and run on iOS simulator (macOS only) |
| `npm run lint` | Run ESLint on all source files |
| `npm test` | Run Jest test suite |

---

## Dependencies

### Runtime Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | 19.2.3 | Core UI library |
| react-native | 0.86.0 | Mobile framework |
| @reduxjs/toolkit | ^2.12.0 | State management |
| react-redux | ^9.3.0 | React bindings for Redux |
| @react-navigation/native | ^7.3.10 | Navigation container |
| @react-navigation/native-stack | ^7.18.2 | Stack navigator |
| @react-navigation/bottom-tabs | ^7.18.10 | Bottom tab navigator |
| @react-native-async-storage/async-storage | ^3.1.1 | Persistent local storage |
| axios | ^1.18.1 | HTTP requests |
| react-native-blob-util | ^0.24.10 | File/image download to device |
| react-native-safe-area-context | ^5.8.0 | Safe area insets |
| react-native-screens | ^4.26.2 | Native screen optimization |
| react-native-vector-icons | ^10.3.0 | Icon library |

### Dev Dependencies

| Package | Version | Purpose |
|---|---|---|
| typescript | ^5.8.3 | Type checking |
| eslint | ^8.19.0 | Code linting |
| prettier | 2.8.8 | Code formatting |
| jest | ^29.6.3 | Unit testing |
| @react-native/babel-preset | 0.86.0 | Babel transform |
| @react-native/metro-config | 0.86.0 | Metro bundler config |

---

## Configuration

### API
Images are fetched from the public [Picsum Photos API](https://picsum.photos):
```
GET https://picsum.photos/v2/list?page=1&limit=100
```
The base URL and page size are defined in `src/utils/constants.ts`.

### Cities
The registration form includes a dropdown with 20 Indian cities (Mumbai, Delhi, Bangalore, etc.), defined in `src/utils/constants.ts`.

### Avatars
6 predefined avatars from [Pravatar](https://pravatar.cc) are available for profile pictures, also configured in `src/utils/constants.ts`.

### Theme
Two complete themes (light and dark) are defined in `src/utils/theme.ts` using an indigo/slate color palette. The active theme is applied app-wide via the `useTheme()` hook.

### AsyncStorage Keys
```ts
STORAGE_KEYS = {
  USERS:           '@app_users',
  CURRENT_USER_ID: '@app_current_user_id',
  FAVORITES:       '@app_favorites',   // per-user: @app_favorites_${userId}
}
```

### Prettier
```js
singleQuote: true
trailingComma: 'all'
arrowParens: 'avoid'
```

---

## Architecture Notes

- **No backend required** — all user data and favorites are stored locally in AsyncStorage
- **Client-side pagination** — the app fetches all available images (up to 100) in one API call and paginates them locally with a page size of 10
- **Per-user favorites** — each user's favorites are stored under a unique key (`@app_favorites_${userId}`), so multiple accounts can coexist on the same device
- **New Architecture** — Android `MainActivity.kt` enables Fabric (React Native New Architecture) via `fabricEnabled = true`
- **Session restore** — on launch, `RootNavigator` dispatches `restoreSession()` which loads the last logged-in user from storage before rendering any screen
- **Password storage** — passwords are encoded with `btoa()` before storing. This is intentionally simple for demo/assignment purposes and is **not suitable for production**

---

## License

Private — all rights reserved.
