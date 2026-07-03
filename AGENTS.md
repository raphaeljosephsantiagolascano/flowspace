# FlowSpace — notes for coding agents

Expo **SDK 57** app (Expo Router v6, TypeScript, React Native 0.86). Mobile-first
frontend MVP with **mock data only** — no backend, Supabase, or Google APIs.

## Conventions
- **Navigation:** file-based via Expo Router (`app/`). SDK 57's router uses
  `standard-navigation` under the hood; the classic `Tabs` comes from
  `expo-router/js-tabs`.
- **Text:** always use `components/Text.tsx` (`<Text weight={700} size={16} …>`).
  RN can't pick a weight from one family, so we swap Manrope families per weight.
- **Tap:** `components/Tap.tsx` is an animated `Pressable`; pass layout styles
  (incl. `flex`) directly to it — they land on the pressable, not a wrapper.
- **Design tokens** live in `theme/` (colors, fonts, shadows). Status/priority
  colors are centralized in `theme/colors.ts`.
- **Data & state:** `data/mock.ts` (data), `data/store.tsx` (done-tasks + sheet state).

## Checks
- `npx tsc --noEmit` must stay clean.
- Web bundle: `EXPO_OFFLINE=1 CI=1 npx expo export --platform web` (offline flag
  avoids Expo's version API; `expo install`/dependency validation need that API).

See `README.md` for the full screen list and structure.
