# The Lost & Found Detective — Ambitious Hackathon Enhancement Plan

## Implementation Roadmap

### Phase 1 — Smart Notification Centre & Header Integration
- **Files:** `src/types/index.ts`, `src/components/common/NotificationBell.tsx`, `src/components/layout/Navbar.tsx`, `server/src/routes/api.ts`
- **Features:** Notification dropdown with unread counter, mark as read, navigate to case, persistent in-memory/server store.

### Phase 2 — Campus Intelligence & Local Zone Map
- **Files:** `src/components/campus/CampusZoneMap.tsx`, `src/pages/CampusIntelligencePage.tsx`, `src/components/layout/Navbar.tsx`
- **Features:** SVG campus zone map showing report hotspots (Library, Student Union, Science & Tech, Engineering Quad, Gym), security desks, and zone statistics.

### Phase 3 — Investigation Command Centre & Duplicate Detection
- **Files:** `src/pages/InvestigationCommandPage.tsx`, `src/components/investigations/DuplicateAlertCard.tsx`
- **Features:** Active investigation overview, 4-agent trace timeline, case history logs, duplicate report detection based on title & location overlap.

### Phase 4 — Analytics & Impact Dashboard
- **Files:** `src/pages/AnalyticsPage.tsx`
- **Features:** Recovery rate % calculation, category distribution progress bars, zone activity metrics, and report volume statistics.

### Phase 5 — Campus Pickup Pass & Progress Step Tracker
- **Files:** `src/components/recovery/PickupPassCard.tsx`, `src/pages/RecoveryPage.tsx`
- **Features:** Visual progress tracker (`Potential Match` → `Verification` → `Staff Review` → `Pickup Ready` → `Handover` → `Recovered`), QR code representation, atomic handover confirmation.

### Phase 6 — Hackathon Guide (`HACKATHON_GUIDE.md`) & Test Suite Expansion
- **Files:** `HACKATHON_GUIDE.md`, `src/components/__tests__/Enhancements.test.tsx`
- **Features:** 3-minute judge presentation script, architecture overview, setup instructions, and expanded Vitest test coverage for new components.
