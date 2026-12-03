---
name: Civic Inclusion Clarity
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#434655'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#747686'
  outline-variant: '#c4c5d7'
  surface-tint: '#2151da'
  primary: '#0037b0'
  on-primary: '#ffffff'
  primary-container: '#1d4ed8'
  on-primary-container: '#cad3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#3526bd'
  on-tertiary: '#ffffff'
  tertiary-container: '#4e45d5'
  on-tertiary-container: '#d3d0ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001551'
  on-primary-fixed-variant: '#0039b5'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#e3dfff'
  tertiary-fixed-dim: '#c3c0ff'
  on-tertiary-fixed: '#100069'
  on-tertiary-fixed-variant: '#372abf'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-sm:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  label-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 24px
  label-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-tablet: 1.5rem
  gutter-desktop: 2rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a human-centered, institutional, and radically accessible environment tailored for Persons with Disabilities (PwD) navigating careers, government entitlements, and vocational growth. The visual narrative rejects both medicalized clinical sterility and patronizing cheerfulness; instead, it adopts an aesthetic of civic empowerment, state-level reliability, and functional dignity reminiscent of Apple Health, DigiLocker, and GOV.UK.

### Design Movement & Core Ethos
The aesthetic merges **Modern Civic-Tech Clarity** with **Strict Inclusive Functionalism**:
- **Clarity Over Novelty:** Visual flourishes are eliminated in favor of explicit affordances, predictable spatial layouts, and immediate legibility.
- **Dual-Encoding Principle:** Color is strictly secondary to typography, iconography, and explicit spatial positioning. No state, validation, badge, or navigation change is signaled through color shifts alone.
- **Cognitive Ease & Reassurance:** Large, generous tap footprints (minimum 48px), stable baseline grids, clear section delimitation, and persistent assistive anchors ensure users with motor, cognitive, visual, or neurological differences interact with confidence.

## Colors

The palette is engineered to surpass WCAG 2.2 AAA contrast thresholds (7:1 for normal text, 4.5:1 for graphical elements and large headings) against light substrates.

### System Roles
- **Canvas Base (`#F8FAFC`):** Crisp slate off-white serving as the foundational viewport background, minimizing glare while preserving edge clarity.
- **Surface Elevation (`#FFFFFF`):** High-opacity pure white for interactive panels, cards, and modal sheets.
- **Primary Brand / Action (`#1D4ED8`):** Trustworthy cobalt blue reserved for primary call-to-actions, focused elements, and active states. Interactive active/hover switches down to `#1E40AF`.
- **Text & Content Hierarchy:**
  - *Primary Headings & Body (`#0F172A`):* High-contrast slate navy delivering >13:1 contrast against pure white.
  - *Secondary & Supporting Text (`#475569`):* Accessible slate gray strictly adhering to >7:1 WCAG AAA standards.
- **Semantic Channels:**
  - *Verified / Success (`#0D9488` / `#16A34A`):* Deep institutional teal and forest green paired with checkmarks for verified schemes and certificates.
  - *Warning / Attention (`#D97706` / `#B45309`):* Warm amber accompanied by outline badges for application deadlines or missing document alerts.
  - *Accents (`#4338CA` / `#6D28D9`):* Reserved for high-value career modules, vocational grants, and digital credential badges.
- **Focus Indicator Ring:** 3px solid `#1D4ED8` with a 2px outer `#FFFFFF` gap offset, guaranteeing visual distinction across all backgrounds.

## Typography

Typography prioritizes unambiguous character shapes and sustained readability across multilingual scripts (Devanagari and Latin):
- **Display & Section Headers:** Set in `Inter` (weights 600 and 700) for structural neutrality, tight alignment, and strong optical weight.
- **Reading Content, Inputs, & Labels:** Set in `Atkinson Hyperlegible Next` to differentiate ambiguous characters (e.g., lowercase 'l', uppercase 'I', numeral '1', and zero with cross-strokes).
- **Core Parameters:** Base body font size never drops below 16px (`1rem`), with a default line height multiplier of `1.5` to `1.625` to eliminate text crowding. Paragraph spacing is explicitly locked to `1em`.
- **System-Wide Font Scaling Modes:**
  - *Standard Mode:* As defined in the typography matrix.
  - *Enlarged Mode (A+):* System scales all body and label tokens by 1.25x (e.g., base body shifts from 16px to 20px).
  - *Dyslexia Mode:* Dynamically replaces reading nodes with open-aperture forms, widened tracking (+0.03em), and expanded line pitch (+1.75).

## Layout & Spacing

The layout model applies an intentional, touch-first responsive grid structured around a consistent 8px/4px spatial cadence:
- **Mobile (<640px):** Single-column vertical flow with 16px (`1rem`) outer margins and 16px gutters. Navigation anchors persistently hug the viewport extremes (top assistive ribbon and bottom operational tab bar).
- **Tablet (640px–1024px):** 6-column fluid grid, 24px (`1.5rem`) margins and gutters. Cards and multi-step forms organize into symmetrical 3-column pairs.
- **Desktop (1024px+):** 12-column layout capped at a maximum readability container width of `1280px` (`80rem`), centered with dynamic canvas margins (`3rem+`).
- **Touch Target Integrity:** Every interactive hitzone maintains a mandatory minimum bounding box of 48px × 48px, even when the visual icon or glyph inside measures 20px or 24px.

## Elevation & Depth

Visual hierarchy uses crisp boundary delineation rather than heavy drop shadows to preserve contrast for users with low contrast sensitivity:
- **Structural Outlines:** Surfaces reside on `#FFFFFF` and rely primarily on a uniform 1px structural stroke (`#E2E8F0`). Under active or focused states, this border transitions to `#1D4ED8` at 2px thickness.
- **Minimal Ambient Diffuse Shadows:** If an interactive layer floats above the viewport (e.g., sheets, sticky navigation bars, modal dialogs), it employs an ambient, neutral-tinted shadow: `0 4px 16px -2px rgba(15, 23, 42, 0.08)`.
- **Assistive High-Contrast Override:** When High-Contrast Mode is triggered, all subtle 1px strokes instantly shift to 2px solid `#0F172A`, backgrounds become pure white `#FFFFFF` or absolute black `#000000`, and blur/shadows are replaced with solid 2px offset borders.

## Shapes

The interface embraces a unified `16px` (`rounded-2xl` / Level 2 extended) shape language:
- **Cards, Modals, & Panels:** Standardized corner radius of `16px` (`1rem`) establishes approachable, friendly forms without reducing inner readable content space.
- **Controls & Buttons:** Form inputs, buttons, and alert strips share uniform `12px` to `16px` corner rounding.
- **Pill Badges & Toggles:** Filter chips and persistent assistive action items employ fully rounded pill forms (`9999px`) to immediately signal togglable state.

## Components

### 1. Persistent Top Accessibility Bar
- **Structure:** Floating or pinned top container; height 52px; white surface `#FFFFFF` with 1px border `#E2E8F0`; pill-shaped secondary containers inside.
- **Affordances:**
  - *Language Selector:* Compact pill segmenting active languages (`EN` | `हिंदी` | `मराठी`) with 48px touch clearance.
  - *Font Scale Toggle:* Dual trigger labeled `A` / `A+` indicating instant viewport text expansion.
  - *High-Contrast (HC):* Monochrome split-circle icon + text label.
  - *Dyslexia Font (DF):* Open book icon + explicit text switch.
  - *Voice Assistant / Read Aloud:* Distinct cobalt circle with a microphone/speaker glyph, triggering immediate TTS (Text-to-Speech) of the active view.

### 2. Bottom Navigation Bar
- **Structure:** Pinned bottom bar; height 72px; white background with a top 1px border (`#E2E8F0`).
- **Tabs (5 total):** `Home`, `Jobs`, `Learn`, `Schemes`, `Vault & Me`.
- **Layout:** Vertical stack per tab (24px icon top, 12px bold label bottom). Active tab features `#1D4ED8` icon and text plus a 3px active bar indicator directly beneath the label.

### 3. Buttons & Action Links
- **Primary:** Background `#1D4ED8`, text `#FFFFFF`, height 48px minimum, radius 16px. Always paired with an operational trailing or leading icon (e.g., arrow, upload).
- **Secondary / Outline:** Background `#FFFFFF`, 2px solid `#1D4ED8`, text `#1D4ED8`.
- **Destructive:** Background `#FEF2F2`, border 1px solid `#EF4444`, text `#B91C1C`.

### 4. Input Fields & Form Controls
- **Text Inputs:** Height 52px, 16px corner radius, background `#FFFFFF`, border 1.5px `#CBD5E1`.
- **Labeling:** Persistent top label in 14px bold `#0F172A` (never relying solely on disappearing placeholder text).
- **Validation Messages:** Embedded inline beneath input with icon + text dual-signal (e.g., red exclamation + message in `#B91C1C`).

### 5. Cards & Information Modules
- **Construction:** Background `#FFFFFF`, border 1px solid `#E2E8F0`, padding 20px, radius 16px.
- **Card Badges:** Government scheme badges use green `#0D9488` with a verified checkmark icon; application status tags use amber `#D97706` with an hourglass icon.

### 6. Verification & Accessible Audio Chips
- **Media Player / Audio Transcripts:** Embedded within cards for users with low vision; large play/pause button (48px) with visual soundwave animation and live transcript toggle.