# FlavorDash 🍳

FlavorDash is a modern, responsive React Native mobile application built for food enthusiasts, home cooks, and students looking for quick, delicious meal inspiration. Powered by a live third-party public API, the app allows users to search global recipes instantly, browse through categorized lists with rich imagery, and view step-by-step cooking instructions.

---

## 📱 Project Overview
- **App Title:** FlavorDash
- **Program:** Software Development Diploma, Bow Valley College
- **Course:** React Native App Development — Final Term Project
- **Team Members & Responsibilities:**
  - **Muhammad Parwaz** — Core navigation setup (`App.js`), **Home Screen** (`HomeScreen.js` — search bar and quick categories), and **Recipe List Screen** (`ListScreen.js` — `FlatList` recipe results).
  - **Mark Angelo Genetia** — **Recipe Details Screen** (`DetailsScreen.js` — meal image, ingredient checklist, and cooking instructions), **TheMealDB API** integration via Axios (`async/await`), and testing/QA.

---

## 🛠️ Tech Stack & Technical Features
- **Framework:** React Native (Expo)
- **API Integration:** Axios (`async/await`) fetching live data from **TheMealDB API**
- **Navigation:** `@react-navigation/native` (Stack Navigator for seamless screen transitions)
- **Layout & Styling:** StyleSheet utilizing Flexbox (`flexDirection`, `justifyContent`, `alignItems`, `padding`, `margin`) for cross-device responsiveness
- **State Management:** React Hooks (`useState`, `useEffect`) and custom hooks
- **Performance:** Optimized `FlatList` component for rendering dynamic recipe lists
- **UI Enhancements:** Expo Vector Icons (`Ionicons`) and responsive remote image components

---

## 📂 Planned Application Screens
1. **Home / Search Screen (`HomeScreen`):** Features a search bar and quick category navigation.
2. **Recipe List Screen (`ListScreen`):** Displays query results efficiently using a high-performance `FlatList`.
3. **Recipe Details Screen (`DetailsScreen`):** Shows complete ingredient checklists, featured images, and cooking instructions.

---

## 🚀 Setup & Installation Steps

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/mparwaz/FlavorDash.git](https://github.com/mparwaz/FlavorDash.git)
   cd FlavorDash
