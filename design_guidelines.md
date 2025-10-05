# WeatherView Design Guidelines

## Design Approach

**Reference-Based Strategy:** Drawing inspiration from Apple Weather (data clarity and elegance), Airbnb (trust and exploration), and Notion (organizational tools), creating a sophisticated weather intelligence platform that bridges scientific credibility with personal, intuitive user experience.

**Core Principle:** Transform complex NASA climate data into an approachable, visually engaging interface that builds confidence in travel planning decisions while making wardrobe management delightful.

---

## Color Palette

### Light Mode
- **Primary Brand:** 212 85% 45% (Deep sky blue - trust, intelligence, NASA association)
- **Surface/Background:** 0 0% 98% (Off-white for reduced eye strain)
- **Text Primary:** 220 20% 15% (Near-black with blue undertone)
- **Text Secondary:** 220 15% 45%
- **Success (Good Weather):** 145 70% 42% (Fresh green)
- **Warning (Caution):** 35 95% 55% (Warm orange)
- **Alert (Bad Weather):** 355 85% 50% (Clear red)
- **Card Background:** 0 0% 100% (Pure white)
- **Borders:** 220 15% 90%

### Dark Mode
- **Primary Brand:** 212 90% 65% (Brighter blue for dark backgrounds)
- **Surface/Background:** 220 18% 12% (Deep blue-tinted dark)
- **Text Primary:** 0 0% 95% (Soft white)
- **Text Secondary:** 220 10% 65%
- **Success:** 145 60% 50%
- **Warning:** 35 85% 60%
- **Alert:** 355 75% 60%
- **Card Background:** 220 15% 16%
- **Borders:** 220 12% 25%

**Color Usage Philosophy:** Blue dominates to establish scientific authority and calm confidence. Weather condition colors (green/orange/red) provide instant visual status. Avoid purple or gold accents.

---

## Typography

**Font Families (via Google Fonts CDN):**
- **Primary (Interface):** Inter - clean, highly legible, modern
- **Display (Headlines):** Outfit - geometric warmth for key messaging
- **Data/Monospace:** JetBrains Mono - for temperature/probability displays

**Type Scale:**
- Headline Large: Outfit, 3.5rem (56px), font-bold, tracking-tight
- Headline: Outfit, 2.25rem (36px), font-semibold
- Title: Inter, 1.5rem (24px), font-semibold
- Body Large: Inter, 1.125rem (18px), font-normal
- Body: Inter, 1rem (16px), font-normal
- Caption: Inter, 0.875rem (14px), font-medium
- Small: Inter, 0.75rem (12px), font-normal
- Data Display: JetBrains Mono, varies, font-medium

---

## Layout System

**Spacing Primitives:** Consistently use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** for predictable rhythm.

**Container Strategy:**
- Max-width: `max-w-7xl` for main content areas
- Section padding: `px-4 md:px-8 lg:px-12`
- Vertical rhythm: `py-8 md:py-12 lg:py-16` for sections
- Card spacing: `p-6` internal, `gap-4` or `gap-6` between items
- Form elements: `space-y-4` for vertical stacking

**Grid Patterns:**
- Weather cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Wardrobe items: `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5`
- Dashboard layout: Sidebar (280px) + main content area

---

## Core Components

### Navigation
- **Top Bar:** Fixed header with logo (left), search bar (center), user menu (right)
- Height: `h-16`, backdrop blur with `bg-white/80 dark:bg-slate-900/80`
- Search bar: Rounded-full, integrated calendar picker icon

### Cards
- **Weather Forecast Cards:** Rounded-xl, shadow-md, with gradient overlays for weather conditions
- **Wardrobe Item Cards:** Rounded-lg, hover scale transform (scale-105), image with metadata overlay
- **Stat Cards:** Minimal borders, icon + number + label layout
- Consistent padding: `p-6`, consistent gap: `gap-4`

### Data Visualization
- **Temperature Displays:** Large JetBrains Mono numbers with degree symbol, contextual color coding
- **Probability Meters:** Horizontal bars with percentage, gradient fills based on likelihood
- **Weather Icons:** Heroicons for UI controls, custom weather condition icons (sun, cloud, rain, snow, wind)
- **Timeline/Calendar:** Visual day selector with mini weather preview glyphs

### Forms (Wardrobe Management)
- **Input Fields:** Rounded-lg borders, focus ring in primary blue, `p-3` padding
- **Image Upload:** Dashed border drop zone, preview thumbnail grid
- **Tags/Labels:** Pill-shaped badges (rounded-full) for clothing attributes (Summer, Waterproof, Formal, etc.)
- **Select Dropdowns:** Custom styled with chevron icons

### Buttons
- **Primary CTA:** Solid primary blue background, white text, rounded-lg, `px-6 py-3`, font-semibold
- **Secondary:** Outline variant with primary border, transparent background with blur when over images
- **Icon Buttons:** Square or circular, subtle hover background

### Modals/Overlays
- **Outfit Suggestion Modal:** Centered, max-w-2xl, rounded-xl, with backdrop blur
- **Wardrobe Item Detail:** Slide-over panel from right, full height

---

## Images

### Hero Section
**Placement:** Top of landing/home page, full-width, 70vh height

**Image Description:** Split-screen composition showing a traveler with perfectly packed luggage on one side (sunny destination) and organized clothing items laid out on the other side. Should convey preparation, confidence, and intelligent planning. Overlay with gradient from transparent to background color at bottom edge for smooth content transition.

### Feature Illustrations
**In-App Screenshots:** Throughout marketing materials showing actual interface with weather data and wardrobe suggestions

**Wardrobe Gallery:** User-uploaded clothing item photos in organized grid, high-quality product-style photography encouraged

---

## Unique Design Elements

### NASA Data Badge
Small, subtle indicator showing "Powered by NASA GPM IMERG & ERA5" with space agency credibility

### Weather-Responsive UI
Subtle background gradients that shift based on forecast (warm tones for sunny, cool for rain, neutral for clouds)

### Outfit Suggestion Layout
Side-by-side comparison: Weather forecast (left column) + Suggested outfit items (right column) with connecting visual logic lines

### Freemium Indicator
Clear visual differentiation between free (wardrobe catalog) and premium (weather analysis + suggestions) features using subtle lock icons and upgrade prompts

---

## Animation Principles

**Minimal and Purposeful:**
- Card hover: subtle scale transform and shadow increase
- Data loading: skeleton screens with shimmer effect
- Modal entrance: gentle fade + slide from bottom
- NO complex scroll-triggered animations
- Transition durations: 150-300ms for snappy feel

---

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios in both modes
- Dark mode toggle in user menu (moon/sun icon)
- All interactive elements: min 44x44px touch targets
- Form inputs maintain consistent styling across both modes with proper focus states
- Color is never the only indicator (pair with icons or text)