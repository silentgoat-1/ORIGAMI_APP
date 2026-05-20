# Oristep - Premium Origami Lab 🦢

Oristep is a premium, mobile-first MVP application designed to help users learn the art of origami. It features an immersive folding experience, progress tracking, local achievements, paper stash management, and a highly polished UI.

## 🎨 Design Philosophy ("Professional Polish")
The application implements a "Professional Polish" design theme:
- **Typography:** `Playfair Display` for elegant serif headings and `Inter` for clean, readable sans-serif UI elements.
- **Colors:** A paper-inspired palette with soft whites (`#FFFFFF`), off-white backgrounds (`#F9F7F4`), subtle creases (`#EBE6DE`), and deep ink text (`#2D2D2D`).
- **Styling:** Gentle shadows, heavily rounded cards (`rounded-[2rem]`), minimalist borders, and glass-morphism effects.

## ✨ Key Features
- **Daily Fold Recommendations**: A deterministic logic recommends a single pattern every day.
- **Home:** Dashboard showing the current active pattern and featured origami projects.
- **Browse:** Search and filter through available patterns by categories (Animals, Objects, Modular, etc.).
- **Pattern Detail:** View estimated time, difficulty, and total steps before starting.
- **Fold Mode:** The core experience. An immersive, distraction-free view guiding the user step-by-step with progress tracking.
- **Projects & Achievements:** Easy access to currently "In Progress" folds, saved "Favorites", and gamified folding milestones (badges, streak tracking).
- **Settings & Paper Stash:** Track the origami paper you own including sizes, colors, and types, and manage app preferences. 

## 🛠️ Tech Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router v6.28 with v7 future flags
- `motion` (Framer Motion)
- `lucide-react`
- Context API & `localStorage` strictly for all data

## 📂 Architecture & State Management
- `Context API & localStorage`: The app avoids heavy backend requirements. State like `favorites`, `user progress`, `achievements`, and `paper stash` are managed via React Context and safely synced locally using `localStorage`.

## 🔒 Privacy & Local Storage
Oristep stores progress and preferences locally on the device using `localStorage`. The app does not require an account, has no external trackers, and transmits no analytics or ads. All local data can be cleared safely from the Settings view without affecting unrelated data.

## 📱 Android Readiness
This application is designed specifically with mobile-first constraints using a `max-w-md` viewport lock, ensuring it acts as an elegant native-like experience before conversion.

## 🚀 Local Development
Start the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```
