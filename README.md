# OnSurance (React Native 0.86 upgrade)

Insurance & utility policy digital-wallet app. This is a **fresh React Native
0.86 project** created to migrate the original RN 0.63.2 (2021) codebase to
current React Native standards, with all third-party libraries updated and
abandoned ones replaced.

- **React Native:** 0.86.0
- **React:** 19.2.3
- **Architecture:** New Architecture (Fabric/TurboModules) enabled
- **App bundle id (iOS):** `org.reactjs.native.example.OnSurance` (matches the
  bundled `GoogleService-Info.plist`)
- **Android applicationId:** `com.onsurance`

---

## Prerequisites

| Tool | Required version | Notes |
|------|------------------|-------|
| **Node.js** | **>= 22.11** (tested on **22.23.1**) | RN 0.86 requires Node 22+. Manage with `nvm`. |
| **npm** | 10.x+ (tested 10.9.8) | Comes with Node 22. |
| **Watchman** | latest | Recommended by RN. See caveat below. |
| **Ruby** | 2.6+ (system Ruby is fine) | Only used by CocoaPods/xcodeproj. |
| **CocoaPods** | **1.17+** | Install via Homebrew (`brew install cocoapods`) — the system-gem CocoaPods on macOS is often broken. |
| **Xcode** | 16+ (tested 26.5) | With Command Line Tools + an iOS Simulator. |
| **JDK** | **17** | For Android. Install `brew install openjdk@17`. |
| **Android SDK** | Platform 35 + build-tools | Via Android Studio; set `ANDROID_HOME`. |

### Recommended environment setup (macOS)

```bash
# Node (via nvm)
nvm install 22
nvm alias default 22

# JDK 17 (Android)
brew install openjdk@17
export JAVA_HOME="$(brew --prefix openjdk@17)"
export PATH="$JAVA_HOME/bin:$PATH"

# CocoaPods (self-contained, avoids broken system Ruby ffi)
brew install cocoapods
```

---

## Getting started

```bash
# 1. Install JS dependencies
npm install --legacy-peer-deps

# 2. Install iOS pods (see the important note below about the env vars)
cd ios
RCT_USE_RN_DEP=0 RCT_USE_PREBUILT_RNCORE=0 pod install
cd ..

# 3. Start Metro (keep running in its own terminal)
npm start

# 4. In another terminal, build & run
npm run ios       # iOS Simulator
npm run android   # Android emulator/device
```

---

## Important build/run caveats

### 1. iOS pods must be installed with two env vars
`react-native-firebase` requires the Firebase iOS SDK to be linked as **static
frameworks** (`use_frameworks! :linkage => :static` + `$RNFirebaseAsStaticFramework`
are already set in the `Podfile`). RN 0.84+ ships a pre-compiled, dynamically
linked React Native distribution that conflicts with this, so pods **must** be
installed with:

```bash
RCT_USE_RN_DEP=0 RCT_USE_PREBUILT_RNCORE=0 pod install
```

Running a plain `pod install` will produce non-modular-header / linkage errors.

### 2. Watchman can stall Metro in some environments
If `npm start` runs but the app hangs forever on **"Loading from Metro…"**
(Metro sits at 0% CPU and never serves the bundle), Watchman's file-watch has
stalled. Fix it with:

```bash
watchman watch-del-all
watchman shutdown-server
```

Then restart Metro. (As a last resort you can run Metro with Watchman removed
from `PATH`, which forces Metro's built-in Node crawler.)

### 3. Use the workspace, not the project, for iOS
Always open `ios/OnSurance.xcworkspace` (not `.xcodeproj`) in Xcode.

---

## What changed in the upgrade

### Core
- React Native **0.63.2 → 0.86.0**, React **16.13.1 → 19.2.3**.
- New Architecture enabled; Swift `AppDelegate`.
- App wrapped in `GestureHandlerRootView` + `SafeAreaProvider`.

### Dependency / API migrations
| Area | Before | After |
|------|--------|-------|
| Navigation | React Navigation v5 | **v7** — `headerMode` / `mode` / `tabBarOptions` migrated to `screenOptions` |
| Storage | `@react-native-community/async-storage` | `@react-native-async-storage/async-storage` |
| Picker | `@react-native-community/picker` | `@react-native-picker/picker` |
| Biometrics | `react-native-touch-id` (unmaintained) | `react-native-biometrics` (wrapper in `src/helpers/biometrics.js` preserves the old call sites) |
| Carousel | `react-native-snap-carousel` (unmaintained) | dependency-free paging `FlatList` in `src/screens/landing/Landing.js` |
| Mock data | `faker` (was in production code) | inlined static data |
| State | redux 4 / react-redux 7 / redux-thunk 2 | **redux 5 / react-redux 9 / redux-thunk 3** (`import {thunk}`) |
| Firebase | v10 | **v23** (app, messaging, crashlytics) |
| Others bumped | axios, moment, vector-icons, webview, image-picker, modal, date-picker, netinfo, clipboard, linear-gradient, etc. | latest majors |

### React 19 compatibility
- Converted `defaultProps` on all 12 function components to **default
  parameters** (React 19 ignores function-component `defaultProps`).
- Added `react-native-get-random-values` polyfill (required by `uuid`).

### iOS native configuration
- Firebase configured in `AppDelegate.swift` (`FirebaseApp.configure()`), with
  `GoogleService-Info.plist` added to the app target.
- Static-framework linking configured in the `Podfile`.
- Added `Info.plist` usage strings: Camera, Photo Library, Photo Library Add,
  and **Face ID** (needed by biometrics).
- Vector-icon fonts registered via `UIAppFonts` (fonts are copied by the
  `RNVectorIcons` pod).

---

## Verification status

- ✅ JS bundle compiles across the entire source tree (Metro).
- ✅ iOS build: `** BUILD SUCCEEDED **` (Debug, iPhone simulator).
- ✅ App launches on iPhone 16 simulator; Firebase initializes; Landing
  carousel, gradients, icons, Redux and navigation all render with no red-box /
  JS runtime errors.
- ⏳ Android build not yet verified (iOS was prioritized). JDK 17 and font/config
  are in place for it.

---

## Project structure

```
src/
├── navigators/   # React Navigation stacks + bottom tabs
├── screens/      # ~70 feature screens
├── components/   # ~60 reusable UI components
├── redux/        # actions, reducers, selectors, store
└── helpers/      # axiosInstance, utils, globalStyles, biometrics
asserts/          # images & JSON assets (note: original folder name kept)
```

Backend API base URL: `https://api.onesurance.co.uk` (see
`src/helpers/axiosInstance.js`).
