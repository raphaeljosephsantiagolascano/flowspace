# FlowSpace

> Your space for tasks, projects, notes, and plans.

A calm, premium productivity workspace — solo-first, with optional collaboration
and optional plugins. Built with **Expo Router + React Native + TypeScript**, this
is a high-fidelity, mock-data frontend MVP for **iOS, Android, and Web** from a
single codebase.

This app is the real implementation of the `FlowSpace.dc.html` design prototype
that lives in `../project/`. It recreates every designed screen 1:1 in React Native.

---

## Quick start

```bash
cd flowspace
npm install

# then launch a platform:
npm run web        # open in the browser
npm run ios        # iOS simulator (needs macOS + Xcode)
npm run android    # Android emulator / device
# or:
npm start          # Expo dev server — scan the QR with Expo Go
```

No backend, Supabase, or Google APIs are required. Everything runs on mock data.

### Requirements
- Node 18+ and npm
- Expo SDK 57 (installed via `npm install`)
- For native runs: Xcode (iOS) or Android Studio (Android). For web, nothing extra.

> **Offline note:** If your network blocks Expo's API, prefix commands with
> `EXPO_OFFLINE=1` (e.g. `EXPO_OFFLINE=1 npm run web`).

---

## What's included

A **mobile-first** experience with working navigation, real interactions, and mock
data throughout. Persona: *Alex Rivera*, with six sample projects, tasks, notes,
files, events, collaborators, and plugins.

### Screens
- **Onboarding** (3 slides) → **Login** / **Register**
- **Home dashboard** — greeting, Today's Overview, quick actions, due-today tasks,
  active projects, recent notes
- **Projects** list (filterable) → **Project detail** with 6 tabs
  (Overview / Tasks / Notes / Files / Meetings / Collaborators)
- **Tasks** list (filterable, checkable) → **Task detail** with checklist
- **Calendar** (month grid + upcoming) → **Meeting detail**
- **Notes**, **Files**
- **Collaborators** (owner, members, pending invites, private empty state)
- **Plugins** marketplace → **Plugin detail** placeholders
  (LearnPilot, Google Calendar / Meet / Drive, and more)
- **Settings**, **Profile**
- Friendly **empty states**, plus a global create **bottom sheet**
  (New Task / Project / Note / Event)

### Working interactions
- 5-tab bottom navigation + avatar menu + floating action button
- Filter chips that actually filter (projects, tasks, notes)
- Checkable tasks with strike-through, synced across Home / Tasks / Project / Task detail
- Project-detail tabs, bottom sheets with live form controls, press animations

---

## Project structure

```
flowspace/
├── app/                        # Expo Router file-based routes
│   ├── _layout.tsx             # Root stack: fonts, providers, sheet host
│   ├── index.tsx               # Onboarding (entry)
│   ├── login.tsx  register.tsx
│   ├── (tabs)/                 # Bottom-tab group
│   │   ├── _layout.tsx         # Tabs + custom TabBar + FAB
│   │   ├── home.tsx  projects.tsx  tasks.tsx  calendar.tsx  plugins.tsx
│   ├── project/[id].tsx        # Project detail (6 tabs)
│   ├── task/[id].tsx           # Task detail
│   ├── meeting/[id].tsx        # Meeting detail
│   ├── plugin/[id].tsx         # Plugin detail placeholder
│   ├── notes.tsx  files.tsx  collaborators.tsx  settings.tsx  profile.tsx
│
├── components/                 # Reusable UI
│   ├── Text.tsx                # Manrope-by-weight text
│   ├── Icon.tsx                # SVG icon set (react-native-svg)
│   ├── Tap.tsx                 # Press-scale pressable
│   ├── Button.tsx  Field.tsx   # Buttons + form inputs
│   ├── ui.tsx                  # Card, Badge, ProgressBar, Avatar(Group),
│   │                           #   StatCard, Chip, EmptyState, Checkbox, …
│   ├── cards.tsx               # ProjectCard, TaskCard, NoteCard, FileCard,
│   │                           #   EventCard, PluginCard, TaskRow
│   ├── Screen.tsx              # Safe-area screen scaffold
│   ├── TabBar.tsx  FAB.tsx     # Bottom nav chrome
│   ├── BottomSheetHost.tsx     # Global create sheets
│   ├── AvatarMenu.tsx  BackButton.tsx  Logo.tsx  OnboardingArt.tsx
│   ├── quickActions.ts  vm.ts  # Shared config + task view-model helper
│
├── data/                       # Mock data & state (no backend)
│   ├── mock.ts                 # Projects, tasks, notes, files, events, plugins, user
│   ├── store.tsx               # AppProvider: done-tasks + sheet state
│   ├── pluginDetail.ts         # Per-plugin detail copy
│   └── settings.ts             # Settings sections
│
├── theme/                      # Design tokens
│   ├── colors.ts               # Palette + priority/status/plugin style maps
│   ├── fonts.ts                # Manrope weight→family map + font loader map
│   └── shadows.ts              # Cross-platform shadow presets
│
├── app.json  tsconfig.json  package.json
```

---

## Design system

- **Type:** Manrope (400–800), loaded via `@expo-google-fonts/manrope`.
- **Canvas:** warm off-white `#F6F5F2`; rounded cards, subtle borders, gentle shadows.
- **Primary:** indigo `#5B57E0`, with teal / amber / rose / blue / violet accents.
- **Tokens** live in `theme/`; status & priority colors are centralized in `theme/colors.ts`.

## Wiring up a backend later

The frontend is backend-ready. To go live:
- Replace the arrays in `data/mock.ts` with API/Supabase calls.
- Swap the placeholder actions (Sign In, Create, Invite, plugin Connect) for real ones.
- The plugin detail pages (`plugin/[id].tsx`) are placeholders — connect real integrations when ready.

## Notes
- **Web layout:** this pass ships the mobile-first design (bottom tabs). The desktop
  sidebar layout from the original brief is a planned follow-up; the app is responsive
  and fully usable in a browser today.
- Type-checks clean (`npx tsc --noEmit`) and the web bundle builds with zero runtime errors.
