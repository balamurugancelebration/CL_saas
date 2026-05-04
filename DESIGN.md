# Design System Inspired by SocialPulse

## 1. Visual Theme & Atmosphere

SocialPulse embodies a **bold yet professional** visual language designed for ambitious social media strategists and data-driven marketers. The design combines energetic accents with serious analytical depth, creating an interface that feels both powerful and trustworthy. Sharp geometric forms, confident color choices, and data-forward layouts communicate mastery over social metrics. The aesthetic balances real-time urgency (through animated elements and vibrant alerts) with methodical insight (through clean hierarchies and structured dashboards). This is a workspace for creators and strategists who demand precision without sacrificing visual excitement—an interface that matches their ambition and validates their strategic decisions through elegant data presentation.

**Key Characteristics:**
- Bold, high-contrast color palette with confident primary accent
- Data-forward layout with emphasis on clarity and quick scanning
- Energetic micro-interactions that reward user engagement
- Professional neutrals paired with vibrant signal colors for emphasis
- Sharp 8px-based geometric hierarchy
- Confident, readable typography with strong weights
- Real-time data visualization support with crisp borders and clean lines

## 2. Color Palette & Roles

### Primary

- **Brand Indigo** (`#2563EB`): Primary call-to-action buttons, key interactive elements, main navigation highlights, primary data series in charts. Conveys trust and professional authority.
- **Action Blue** (`#1E40AF`): Hover and active states for primary actions, deepens engagement signaling.

### Accent Colors

- **Energy Orange** (`#FF8C42`): Secondary CTAs, alerts, trending indicators, growth metrics, energetic emphasis. Signals momentum and positive change.
- **Performance Green** (`#10B981`): Positive metrics, up-trending data, success states, approval confirmations. Communicates positive performance.
- **Alert Red** (`#EF4444`): Warnings, declining metrics, errors, critical alerts. Demands immediate attention.
- **Neutral Purple** (`#A78BFA`): Tertiary interactive elements, neutral tags, secondary emphasis, audience insights.

### Interactive

- **Link Active** (`#1E40AF`): Underlined links in focus or hover.
- **Focus Ring** (`#3B82F6`): Keyboard focus outlines on inputs and buttons (2px solid).
- **Disabled State** (`#D1D5DB`): Inactive buttons, disabled inputs, unavailable actions.

### Neutral Scale

- **Text Primary** (`#111827`): Main body text, headings, primary information hierarchy.
- **Text Secondary** (`#6B7280`): Supporting text, captions, metadata, secondary information.
- **Text Tertiary** (`#9CA3AF`): Placeholder text, disabled text, lowest information priority.
- **Border Subtle** (`#E5E7EB`): Component borders, dividers, grid lines, light separation.
- **Border Strong** (`#D1D5DB`): Input borders, card borders, more defined separation.

### Surface & Borders

- **Surface Primary** (`#FFFFFF`): Main content backgrounds, card surfaces, modal backgrounds.
- **Surface Secondary** (`#F9FAFB`): Alternative backgrounds, hover states for cards, section separators.
- **Surface Tertiary** (`#F3F4F6`): Tag backgrounds, disabled states, low-emphasis containers.
- **Surface Dark** (`#1F2937`): Dark mode primary surface (when applicable).

### Shadow Colors

- **Shadow Soft** (`rgba(0, 0, 0, 0.04)`): Subtle elevation on cards and containers.
- **Shadow Medium** (`rgba(0, 0, 0, 0.08)`): Standard component shadows on modals and overlays.
- **Shadow Strong** (`rgba(0, 0, 0, 0.12)`): Prominent shadows on floating menus and popovers.

## 3. Typography Rules

### Font Family

**Primary Font:** Inter (Google Fonts)
- Fallback stack: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- Usage: All body text, buttons, navigation, form labels. Clean, highly legible, excellent at small sizes, professional yet friendly.

**Secondary Font:** Sora (Google Fonts)
- Fallback stack: `Sora, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- Usage: Display text, primary headings (H1–H2), navigation headings. Modern, bold personality, commands attention.

**Monospace Font:** JetBrains Mono (Google Fonts)
- Fallback stack: `"JetBrains Mono", "Courier New", monospace`
- Usage: Code blocks, metric numbers in data tables, algorithm displays, technical reference.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|-----------------|-------|
| **Display Large** | Sora | 48px | 700 | 56px (1.17) | -0.5px | Page hero titles, primary dashboard headers |
| **Display Medium** | Sora | 36px | 700 | 44px (1.22) | -0.25px | Section headers, feature introductions |
| **Heading 1** | Sora | 28px | 700 | 36px (1.29) | 0px | Primary card headers, major sections |
| **Heading 2** | Sora | 24px | 600 | 32px (1.33) | 0px | Secondary headers, subsection titles |
| **Heading 3** | Inter | 20px | 700 | 28px (1.4) | 0px | Minor section headers, tab labels |
| **Body Large** | Inter | 16px | 500 | 24px (1.5) | 0px | Primary body text, button labels, form labels |
| **Body Regular** | Inter | 14px | 500 | 20px (1.43) | 0px | Standard body text, card descriptions, metadata |
| **Body Small** | Inter | 12px | 500 | 16px (1.33) | 0px | Captions, secondary metadata, chart labels |
| **Label Large** | Inter | 13px | 600 | 18px (1.38) | 0.5px | Navigation items, badge text, button labels |
| **Label Small** | Inter | 11px | 600 | 14px (1.27) | 0.4px | Small UI labels, timestamps, helper text |
| **Monospace** | JetBrains Mono | 13px | 400 | 20px (1.54) | 0px | Code, API references, numeric KPIs |

### Principles

- **Confident Hierarchy:** Bold weights (600–700) for headings convey authority; neutral weights (400–500) for body ensure readability.
- **Clarity Over Trends:** Generous line heights (1.4–1.5 for body) and letter spacing optimize for scanning dashboards and data-heavy interfaces.
- **Responsive Scaling:** Font sizes scale down by 2–4px on tablets and 4–8px on mobile to maintain proportions and readability.
- **Monospace Precision:** Monospace fonts reserved for numeric data, code, and technical metadata to signal precision and immutability.
- **Contrast & Accessibility:** All text meets WCAG AA contrast ratios (4.5:1 minimum for body, 3:1 for large text).

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background:** `#2563EB`
- **Text Color:** `#FFFFFF`
- **Padding:** `10px 24px`
- **Font:** Inter, 14px, 600 weight
- **Border Radius:** `8px`
- **Border:** `none`
- **Hover State:** Background `#1E40AF`, box-shadow `0 4px 12px rgba(37, 99, 235, 0.2)`
- **Active State:** Background `#1E3A8A`, box-shadow `inset 0 2px 4px rgba(0, 0, 0, 0.1)`
- **Disabled State:** Background `#D1D5DB`, Text Color `#9CA3AF`, cursor `not-allowed`, no hover effect
- **Focus State:** Outline `2px solid #3B82F6`, outline-offset `2px`

#### Secondary Button
- **Background:** `#F3F4F6`
- **Text Color:** `#111827`
- **Padding:** `10px 24px`
- **Font:** Inter, 14px, 600 weight
- **Border Radius:** `8px`
- **Border:** `1px solid #D1D5DB`
- **Hover State:** Background `#E5E7EB`, box-shadow `0 2px 8px rgba(0, 0, 0, 0.06)`
- **Active State:** Background `#D1D5DB`, box-shadow `inset 0 2px 4px rgba(0, 0, 0, 0.08)`
- **Disabled State:** Background `#F9FAFB`, Text Color `#D1D5DB`, Border Color `#E5E7EB`, cursor `not-allowed`
- **Focus State:** Outline `2px solid #3B82F6`, outline-offset `2px`

#### Ghost Button
- **Background:** `transparent`
- **Text Color:** `#2563EB`
- **Padding:** `10px 24px`
- **Font:** Inter, 14px, 600 weight
- **Border Radius:** `8px`
- **Border:** `1px solid #2563EB`
- **Hover State:** Background `rgba(37, 99, 235, 0.08)`, Border Color `#1E40AF`, Text Color `#1E40AF`
- **Active State:** Background `rgba(37, 99, 235, 0.12)`, Border Color `#1E3A8A`, Text Color `#1E3A8A`
- **Disabled State:** Border Color `#D1D5DB`, Text Color `#D1D5DB`, cursor `not-allowed`
- **Focus State:** Outline `2px solid #3B82F6`, outline-offset `2px`

#### Accent Button (Energy Orange)
- **Background:** `#FF8C42`
- **Text Color:** `#FFFFFF`
- **Padding:** `10px 24px`
- **Font:** Inter, 14px, 600 weight
- **Border Radius:** `8px`
- **Border:** `none`
- **Hover State:** Background `#F97316`, box-shadow `0 4px 12px rgba(255, 140, 66, 0.2)`
- **Active State:** Background `#EA580C`
- **Disabled State:** Background `#D1D5DB`, Text Color `#9CA3AF`, cursor `not-allowed`
- **Focus State:** Outline `2px solid #FF8C42`, outline-offset `2px`

### Cards & Containers

#### Standard Card
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E5E7EB`
- **Border Radius:** `12px`
- **Padding:** `20px`
- **Box Shadow:** `0 1px 3px rgba(0, 0, 0, 0.04)`
- **Hover State:** Box Shadow `0 4px 12px rgba(0, 0, 0, 0.08)`, slight scale transform `translateY(-2px)`
- **Selected State:** Border Color `#2563EB`, box-shadow `0 0 0 3px rgba(37, 99, 235, 0.1), 0 4px 12px rgba(0, 0, 0, 0.08)`

#### Elevated Card (Dashboard Stats)
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E5E7EB`
- **Border Radius:** `12px`
- **Padding:** `24px`
- **Box Shadow:** `0 4px 12px rgba(0, 0, 0, 0.08)`
- **Hover State:** Box Shadow `0 8px 20px rgba(0, 0, 0, 0.12)`, transform `translateY(-4px)`

#### Alert Container (Data Insights)
- **Background:** `#F0F9FF`
- **Border:** `2px solid #0EA5E9`
- **Border Radius:** `8px`
- **Padding:** `16px 20px`
- **Text Color:** `#0C4A6E`
- **Icon Color:** `#0284C7`
- **Font:** Inter, 13px, 500 weight

#### Metric Container (KPI Tile)
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E5E7EB`
- **Border Radius:** `12px`
- **Padding:** `20px`
- **Layout:** Flex column, gap `8px`
- **Metric Value Font:** JetBrains Mono, 28px, 700 weight, color `#111827`
- **Metric Label Font:** Inter, 12px, 500 weight, color `#6B7280`
- **Change Badge:** Background color context (green for +, red for −), padding `4px 8px`, border-radius `4px`, font-size `11px`

### Inputs & Forms

#### Text Input
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D1D5DB`
- **Border Radius:** `8px`
- **Padding:** `10px 12px`
- **Font:** Inter, 14px, 400 weight
- **Text Color:** `#111827`
- **Placeholder Color:** `#9CA3AF`
- **Height:** `40px`
- **Hover State:** Border Color `#B3B8C4`
- **Focus State:** Border Color `#2563EB`, box-shadow `0 0 0 3px rgba(37, 99, 235, 0.1)`, outline `none`
- **Error State:** Border Color `#EF4444`, box-shadow `0 0 0 3px rgba(239, 68, 68, 0.1)`
- **Disabled State:** Background `#F9FAFB`, Border Color `#E5E7EB`, Text Color `#D1D5DB`, cursor `not-allowed`

#### Text Area
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D1D5DB`
- **Border Radius:** `8px`
- **Padding:** `12px`
- **Font:** Inter, 13px, 400 weight
- **Text Color:** `#111827`
- **Resize:** vertical
- **Min Height:** `100px`
- **Line Height:** `1.5`
- **Focus State:** Border Color `#2563EB`, box-shadow `0 0 0 3px rgba(37, 99, 235, 0.1)`

#### Select Dropdown
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D1D5DB`
- **Border Radius:** `8px`
- **Padding:** `10px 12px`
- **Font:** Inter, 14px, 400 weight
- **Height:** `40px`
- **Arrow Icon Color:** `#6B7280`
- **Hover State:** Border Color `#B3B8C4`
- **Focus State:** Border Color `#2563EB`, box-shadow `0 0 0 3px rgba(37, 99, 235, 0.1)`

#### Checkbox
- **Size:** `18px × 18px`
- **Border Radius:** `4px`
- **Unchecked State:** Border `2px solid #D1D5DB`, Background `#FFFFFF`
- **Checked State:** Background `#2563EB`, Border `2px solid #2563EB`, checkmark color `#FFFFFF`
- **Hover State:** Border `2px solid #9CA3AF` (unchecked) or shadow `0 0 0 3px rgba(37, 99, 235, 0.1)` (checked)
- **Focus State:** Outline `2px solid #3B82F6`, outline-offset `2px`
- **Disabled State:** Background `#F3F4F6`, Border Color `#D1D5DB`, opacity `0.6`

#### Radio Button
- **Size:** `18px × 18px`
- **Border:** `2px solid #D1D5DB`
- **Background:** `#FFFFFF`
- **Border Radius:** `50%`
- **Checked State:** Border `2px solid #2563EB`, inner circle `8px #2563EB`
- **Hover State:** Border `2px solid #9CA3AF`
- **Focus State:** Outline `2px solid #3B82F6`, outline-offset `2px`
- **Disabled State:** Border Color `#D1D5DB`, opacity `0.6`

#### Form Label
- **Font:** Inter, 13px, 600 weight
- **Color:** `#111827`
- **Margin Bottom:** `8px`
- **Display:** block

#### Field Helper Text
- **Font:** Inter, 11px, 400 weight
- **Color:** `#6B7280`
- **Margin Top:** `4px`
- **Display:** block

#### Error Message
- **Font:** Inter, 12px, 500 weight
- **Color:** `#EF4444`
- **Margin Top:** `6px`
- **Icon Color:** `#EF4444`

### Navigation

#### Top Navigation Bar
- **Background:** `#FFFFFF`
- **Border Bottom:** `1px solid #E5E7EB`
- **Height:** `64px`
- **Padding:** `0 24px`
- **Display:** flex, align-items center, justify-content space-between
- **Box Shadow:** `0 1px 3px rgba(0, 0, 0, 0.04)`

#### Logo / Branding
- **Font:** Sora, 20px, 700 weight
- **Color:** `#2563EB`
- **Letter Spacing:** `-0.5px`

#### Navigation Link (Primary)
- **Font:** Inter, 14px, 500 weight
- **Color:** `#6B7280`
- **Padding:** `8px 12px`
- **Border Radius:** `6px`
- **Hover State:** Color `#111827`, Background `#F3F4F6`
- **Active State:** Color `#2563EB`, Background `rgba(37, 99, 235, 0.08)`, bottom-border `2px solid #2563EB` (underline variant)

#### Navigation Link (Secondary, Sidebar)
- **Font:** Inter, 13px, 500 weight
- **Color:** `#6B7280`
- **Padding:** `12px 16px`
- **Border Radius:** `8px`
- **Margin Bottom:** `4px`
- **Hover State:** Color `#111827`, Background `#F3F4F6`
- **Active State:** Color `#FFFFFF`, Background `#2563EB`, left-border `3px solid #FF8C42`
- **Icon Size:** `18px`, margin-right `10px`

#### Sidebar
- **Background:** `#FFFFFF`
- **Border Right:** `1px solid #E5E7EB`
- **Width:** `240px`
- **Padding:** `20px 0`
- **Overflow:** auto
- **Max Height:** `calc(100vh - 64px)`

#### Tab Navigation (Horizontal Tabs)
- **Container Border Bottom:** `1px solid #E5E7EB`
- **Tab Font:** Inter, 13px, 600 weight
- **Tab Color:** `#6B7280`
- **Tab Padding:** `12px 20px`
- **Tab Border Bottom:** `2px solid transparent`
- **Hover State:** Color `#111827`, Border-Bottom `2px solid #D1D5DB`
- **Active State:** Color `#2563EB`, Border-Bottom `2px solid #2563EB`
- **Gap Between Tabs:** `0px` (tabs meet at edges)

### Badges

#### Badge Default
- **Background:** `#F3F4F6`
- **Text Color:** `#111827`
- **Font:** Inter, 11px, 600 weight
- **Padding:** `4px 8px`
- **Border Radius:** `4px`
- **Border:** `none`

#### Badge Primary
- **Background:** `rgba(37, 99, 235, 0.1)`
- **Text Color:** `#1E40AF`
- **Font:** Inter, 11px, 600 weight
- **Padding:** `4px 8px`
- **Border Radius:** `4px`

#### Badge Success
- **Background:** `rgba(16, 185, 129, 0.1)`
- **Text Color:** `#047857`
- **Font:** Inter, 11px, 600 weight
- **Padding:** `4px 8px`
- **Border Radius:** `4px`

#### Badge Warning
- **Background:** `rgba(255, 140, 66, 0.1)`
- **Text Color:** `#B45309`
- **Font:** Inter, 11px, 600 weight
- **Padding:** `4px 8px`
- **Border Radius:** `4px`

#### Badge Alert
- **Background:** `rgba(239, 68, 68, 0.1)`
- **Text Color:** `#7F1D1D`
- **Font:** Inter, 11px, 600 weight
- **Padding:** `4px 8px`
- **Border Radius:** `4px`

### Data Table

#### Table Container
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E5E7EB`
- **Border Radius:** `12px`
- **Overflow:** hidden

#### Table Header Row
- **Background:** `#F9FAFB`
- **Border Bottom:** `1px solid #E5E7EB`

#### Table Header Cell
- **Font:** Inter, 12px, 700 weight
- **Color:** `#6B7280`
- **Padding:** `12px 16px`
- **Text Align:** left
- **Text Transform:** uppercase
- **Letter Spacing:** `0.5px`

#### Table Body Cell
- **Font:** Inter, 13px, 400 weight
- **Color:** `#111827`
- **Padding:** `14px 16px`
- **Border Bottom:** `1px solid #E5E7EB`

#### Table Row Hover
- **Background:** `#F9FAFB`

#### Table Row Selected
- **Background:** `rgba(37, 99, 235, 0.05)`

### Chart & Graph Components

#### Chart Container
- **Background:** `#FFFFFF`
- **Border:** `1px solid #E5E7EB`
- **Border Radius:** `12px`
- **Padding:** `20px`
- **Box Shadow:** `0 1px 3px rgba(0, 0, 0, 0.04)`

#### Chart Title
- **Font:** Sora, 18px, 700 weight
- **Color:** `#111827`
- **Margin Bottom:** `20px`

#### Chart Legend
- **Font:** Inter, 12px, 500 weight
- **Color:** `#6B7280`
- **Display:** flex, gap `16px`
- **Margin Top:** `16px`

#### Legend Item Color Box
- **Width:** `12px`
- **Height:** `12px`
- **Border Radius:** `3px`
- **Margin Right:** `6px`

### Toast / Notification

#### Toast Container
- **Position:** fixed, bottom right, `24px` from edges
- **Border Radius:** `8px`
- **Padding:** `16px`
- **Font:** Inter, 14px, 500 weight
- **Display:** flex, align-items center, gap `12px`
- **Box Shadow:** `0 8px 20px rgba(0, 0, 0, 0.12)`
- **Animation:** Slide in from right, fade out
- **Z Index:** `1000`

#### Toast Success
- **Background:** `#D1FAE5`
- **Text Color:** `#065F46`
- **Icon Color:** `#10B981`
- **Border Left:** `4px solid #10B981`

#### Toast Error
- **Background:** `#FEE2E2`
- **Text Color:** `#7F1D1D`
- **Icon Color:** `#EF4444`
- **Border Left:** `4px solid #EF4444`

#### Toast Warning
- **Background:** `#FEF3C7`
- **Text Color:** `#78350F`
- **Icon Color:** `#FF8C42`
- **Border Left:** `4px solid #FF8C42`

#### Toast Info
- **Background:** `#E0F2FE`
- **Text Color:** `#0C4A6E`
- **Icon Color:** `#0284C7`
- **Border Left:** `4px solid #0284C7`

### Modal / Dialog

#### Modal Overlay
- **Background:** `rgba(0, 0, 0, 0.5)`
- **Position:** fixed, inset `0`
- **Display:** flex, align-items center, justify-content center
- **Z Index:** `999`

#### Modal Content
- **Background:** `#FFFFFF`
- **Border Radius:** `12px`
- **Box Shadow:** `0 20px 40px rgba(0, 0, 0, 0.15)`
- **Max Width:** `500px` (or context-specific)
- **Width:** `90%` (responsive)
- **Max Height:** `90vh`
- **Overflow:** auto
- **Z Index:** `1000`

#### Modal Header
- **Padding:** `24px`
- **Border Bottom:** `1px solid #E5E7EB`
- **Font:** Sora, 20px, 700 weight
- **Color:** `#111827`
- **Display:** flex, justify-content space-between, align-items center

#### Modal Body
- **Padding:** `24px`
- **Font:** Inter, 14px, 400 weight
- **Color:** `#111827`
- **Line Height:** `1.5`

#### Modal Footer
- **Padding:** `24px`
- **Border Top:** `1px solid #E5E7EB`
- **Display:** flex, justify-content flex-end, gap `12px`

### Dropdown Menu

#### Dropdown Trigger
- **Font:** Inter, 14px, 500 weight
- **Padding:** `8px 12px`
- **Background:** transparent
- **Border:** none
- **Cursor:** pointer
- **Color:** `#6B7280`
- **Hover State:** Color `#111827`

#### Dropdown Menu List
- **Background:** `#FFFFFF`
- **Border:** `1px solid #D1D5DB`
- **Border Radius:** `8px`
- **Box Shadow:** `0 10px 25px rgba(0, 0, 0, 0.1)`
- **Padding:** `8px 0`
- **Min Width:** `160px`
- **Z Index:** `500`

#### Dropdown Menu Item
- **Font:** Inter, 13px, 400 weight
- **Color:** `#111827`
- **Padding:** `10px 16px`
- **Cursor:** pointer
- **Hover State:** Background `#F3F4F6`
- **Active State:** Background `rgba(37, 99, 235, 0.08)`, Color `#2563EB`
- **Disabled State:** Color `#D1D5DB`, cursor `not-allowed`, opacity `0.5`

#### Dropdown Divider
- **Height:** `1px`
- **Background:** `#E5E7EB`
- **Margin:** `4px 0`

## 5. Layout Principles

### Spacing System

Base unit: **8px**

Spacing scale derived from multiples of 8:
- **2px** (`0.25` unit): Micro spacing, icon-to-text gaps, internal button padding adjustments
- **4px** (`0.5` unit): Tight spacing, small gaps between related elements
- **8px** (`1` unit): Padding inside small components, gaps between inline elements
- **12px** (`1.5` unit): Label-to-input gaps, vertical rhythm micro-adjustments
- **16px** (`2` unit): Standard padding in cards, gaps between navigation items
- **20px** (`2.5` unit): Section padding, card content padding
- **24px** (`3` unit): Major section padding, modal padding, sidebar padding
- **32px** (`4` unit): Large section spacing, between major content blocks
- **40px** (`5` unit): Extra-large spacing, between dashboard sections
- **48px** (`6` unit): Page-level spacing, between hero and content
- **64px** (`8` unit): Maximum spacing, rarely used, for full-width sections

**Usage Context:**
- **Components:** Internal padding uses 8–20px depending on component size
- **Sections:** Vertical spacing between sections uses 32–48px
- **Modular Spacing:** Consistent 16–24px between cards in a grid
- **Responsive:** Spacing reduces by 25–50% on mobile devices

### Grid & Container

- **Max Width (Desktop):** `1280px` (breakpoint 1440px with 80px side padding)
- **Max Width (Large):** `1024px` (breakpoint 1024px)
- **Max Width (Tablet):** `100%` with `20px` side padding (breakpoint 768px)
- **Max Width (Mobile):** `100%` with `16px` side padding (breakpoint 480px)

**Column System:**
- **Desktop:** 12-column grid with `20px` gutter
- **Tablet:** 8-column grid with `16px` gutter
- **Mobile:** 4-column grid with `12px` gutter

**Section Patterns:**
- **Hero Section:** Full-width background with centered max-width container
- **Dashboard Grid:** 1–4 columns of equal-width cards based on breakpoint
- **Sidebar + Content:** Fixed 240px sidebar (desktop), collapsible to hamburger (mobile) with flexible content area
- **Modal Dialog:** Centered on screen, responsive width with max-width constraint

### Whitespace Philosophy

Whitespace is a strategic tool for cognitive clarity and emphasis. The design uses generous internal padding within containers (20–24px) to create "breathing room" around content. Vertical spacing between sections is proportionally larger (32–48px) than horizontal spacing to establish visual hierarchy and guide scanning. Cards are separated by 16px minimum to allow visual distinction while maintaining cohesion. Content within cards uses 8px gaps for related micro-content (label + input, icon + text). This approach ensures that data-heavy dashboards remain scannable and insights stand out rather than blending together. Strategic use of Surface Secondary backgrounds (`#F9FAFB`) subtly groups related content without explicit borders.

### Border Radius Scale

- **2px** (`border-radius: 2px`): Minimal radius for very tight components (small toggles, micro-UI)
- **4px** (`border-radius: 4px`): Tight radius for badges, small inputs, subtle accents
- **6px** (`border-radius: 6px`): Tab controls, subtle component definition
- **8px** (`border-radius: 8px`): Standard radius for inputs, buttons, alerts, dropdowns, small modals
- **12px** (`border-radius: 12px`): Cards, larger containers, elevated surfaces, standard modals
- **16px** (`border-radius: 16px`): Large modals, gallery containers, hero sections (rarely used)
- **50%** (`border-radius: 50%`): Circles (avatars, badges, radio buttons)

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| **Flat (L0)** | `none` | Text, basic UI, flat backgrounds |
| **Subtle (L1)** | `0 1px 3px rgba(0, 0, 0, 0.04)` | Card default state, subtle elevation |
| **Raised (L2)** | `0 4px 12px rgba(0, 0, 0, 0.08)` | Card hover, standard popovers, floating buttons |
| **Floating (L3)** | `0 8px 20px rgba(0, 0, 0, 0.12)` | Dropdowns, elevated modals, important overlays |
| **Modal (L4)** | `0 20px 40px rgba(0, 0, 0, 0.15)` | Primary modals, critical overlays, toast notifications |

**Shadow Philosophy:**
Shadows are used sparingly and deliberately to establish depth without creating visual clutter. The system avoids multiple layered shadows in favor of clean, single-shadow definitions. Soft shadows (`rgba(0, 0, 0, 0.04–0.15)`) create a sense of floating elements on a logical plane without harsh darkness. Shadows increase proportionally with elevation—higher components (modals, floating menus) receive stronger shadows to clearly separate them from content. Hover states emphasize interactivity through shadow amplification, creating tactile feedback. This approach maintains the professional aesthetic while providing clear visual hierarchy for interactive elements. On cards, subtle shadows (L1) provide minimum distinction; elevated hover states (L2) signal interaction. Modals and dropdowns use stronger shadows (L3–L4) to assert their prominence and modal nature.

## 7. Do's and Don'ts

### Do

- **Use consistent color semantics:** Primary actions use Brand Indigo, positive metrics use Performance Green, alerts use Alert Red. This trains users to instantly recognize information hierarchy.
- **Maintain 8px spacing discipline:** All padding, margins, and gaps should be multiples of 8px for visual harmony and developer implementation ease.
- **Prioritize contrast ratios:** Ensure 4.5:1 contrast minimum for body text, 3:1 for large text or interactive elements. Test with accessibility tools.
- **Leverage typography hierarchy:** Use Sora for bold emphasis (headers, CTAs), Inter for clarity and body content. Bold weight (600–700) signals importance.
- **Apply shadows intentionally:** Use L1 shadows for card defaults, L2 for hover, L3+ for critical overlays. Shadows reinforce depth hierarchy.
- **Embrace generous padding in cards:** 20–24px internal padding makes dashboards feel spacious and readable, not cramped.
- **Use monospace for metrics:** Numeric KPIs and data values in JetBrains Mono signal precision and immutability.
- **Signal interactivity visually:** Hover states, focus rings, and state badges (badges, loading spinners) should make interaction obvious.
- **Design for mobile-first scanning:** Short labels, clear icons, prioritize critical data, collapse secondary content on small screens.
- **Provide visual feedback on load:** Skeleton screens, loading spinners, and progress indicators maintain user confidence during data fetching.

### Don't

- **Don't mix primary and accent colors carelessly:** Avoid using Energy Orange for primary CTAs; reserve it for secondary actions and alerts only.
- **Don't use more than 2 levels of shadow depth in a single view:** Too many shadows create visual noise and reduce clarity.
- **Don't apply 100% opacity backgrounds on overlays:** Use semi-transparent overlays (`rgba(0, 0, 0, 0.5)`) to preserve context while emphasizing modal prominence.
- **Don't exceed 3 typeface styles per interface:** Stick to Sora (headers), Inter (body), JetBrains Mono (code). Mixing fonts dilutes brand consistency.
- **Don't create buttons larger than 48px height:** Overly large buttons waste space and feel cartoonish; stick to 40–48px max.
- **Don't use disabled state grey for non-interactive elements:** Disabled grey (`#D1D5DB`) should only apply to truly disabled inputs/buttons. Use Text Tertiary (`#9CA3AF`) for helper text.
- **Don't ignore focus states on interactive elements:** Every button, input, and link must have a visible focus ring (`2px solid #3B82F6`) for keyboard navigation.
- **Don't create cards without subtle borders:** All card-based content must have a 1px subtle border (`#E5E7EB`) to define boundaries.
- **Don't forget about error and loading states:** Comprehensive UI includes empty states, loading skeletons, error messages, and conflict states—not just happy paths.
- **Don't hardcode colors in component code:** Use CSS variables or design tokens for colors to enable theming and consistency.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Layout Changes | Font Scaling | Key Behaviors |
|------|-------|-----------------|--------------|----------------|
| **Mobile** | 0–479px | Single column, hamburger nav, full-width cards, stacked modals | −20% (16px → 12.8px body) | Collapse sidebar, show/hide secondary content, touch-friendly 44–48px tap targets, compress spacing by 25% |
| **Tablet** | 480–767px | 2 columns, tab navigation, responsive grid (2–3 cards), modals 90vw width | −10% (16px → 14.4px body) | Maintain sidebar toggle, expand to 2-column layouts, 44px minimum tap targets, moderate spacing reduction |
| **Laptop** | 768–1023px | 3–4 column grids, visible sidebar (if present), modals 80vw width, inline secondary content | Baseline (16px) | Full navigation visible, flexible sidebar state, 40px tap targets acceptable, full spacing system |
| **Desktop** | 1024–1279px | 4 column grids, fixed sidebar (240px), max-width containers, modals 600px fixed width | Baseline (16px) | All features visible, optimized data tables, full spacing and component suite |
| **Large Desktop** | 1280px+ | Same as Desktop with max-width constraints, centered layout with side gutters | Baseline (16px) | Max-width container (1280px), responsive 40–80px side padding, full feature parity |

### Touch Targets

- **Minimum touch target:** `44px × 44px` (WCAG recommendation for mobile)
- **Comfortable touch target:** `48px × 48px` (buttons, primary actions)
- **Compact touch target:** `36px × 36px` (secondary actions, icon buttons on densely packed interfaces)
- **Text link tap zone:** Minimum `16px` line-height with `8px` padding above/below to create adequate hit area
- **Icon button minimum:** `40px × 40px` at minimum; 48px preferred for primary navigation
- **Form input height:** `40px` minimum on mobile, `40px` on desktop (comfortable for touch and mouse)

### Collapsing Strategy

**Sidebar Navigation:**
- **Desktop (≥1024px):** Fixed 240px sidebar visible, vertical navigation list
- **Tablet (480–1023px):** Collapsible sidebar toggle in header; clicking toggle reveals slide-out drawer (overlay)
- **Mobile (0–479px):** Hidden by default, hamburger icon in header opens full-screen drawer or slide-out drawer

**Dashboard Grid:**
- **Desktop:** 4 columns of equal-width cards
- **Tablet (768–1023px):** 2–3 columns
- **Tablet (480–767px):** 2 columns, full-width modals
- **Mobile (0–479px):** 1 column, full-width cards stacked vertically

**Data Tables:**
- **Desktop:** Full table with all columns visible, horizontal scroll if needed
- **Tablet (≥768px):** Prioritized columns visible, secondary columns hidden; click row for detail modal
- **Mobile (0–767px):** Card-based layout (one row = one card) with key metrics highlighted, full data in expandable detail view

**Modal Dialogs:**
- **Desktop:** Centered, fixed width (500–600px) with backdrop
- **Tablet:** Centered, 80vw width, responsive padding
- **Mobile:** Full-screen modal with dismiss button at top, padding reduced to 16px, bottom-aligned for thumb reach

**Navigation Tabs:**
- **Desktop:** All tabs visible horizontally, full labels
- **Tablet:** All tabs visible if ≤4, else wrap or scroll horizontally
- **Mobile:** Scrollable horizontal tab list or collapsible dropdown select for >3 tabs

**Top Header:**
- **Desktop:** Full logo, search bar, full user menu
- **Tablet:** Abbreviated logo, search icon (expands on tap), compact user menu
- **Mobile:** Icon-only logo, search icon, hamburger menu (combines nav + profile)

**Spacing Reduction:**
- **Mobile:** All padding reduced by 25–50%: 24px → 16px, 20px → 12px, 16px → 8px
- **Tablet:** Minimal reduction (10%), maintain readability

**Typography Responsive Scaling:**
- **Display Large:** 48px (desktop) → 36px (tablet) → 28px (mobile)
- **Heading 1:** 28px (desktop) → 24px (tablet) → 20px (mobile)
- **Heading 2:** 24px (desktop) → 20px (tablet) → 18px (mobile)
- **Body Large:** 16px (all breakpoints)
- **Body Regular:** 14px (desktop/tablet) → 13px (mobile)

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA:** Brand Indigo (`#2563EB`) — primary buttons, key interactive elements, active navigation
- **Secondary CTA:** Energy Orange (`#FF8C42`) — secondary actions, alerts, trending/growth signals
- **Success / Positive:** Performance Green (`#10B981`) — up-trending metrics, approval, success states
- **Warning / Alert:** Alert Red (`#EF4444`) — declining metrics, errors, warnings, critical actions
- **Background (Primary):** Surface Primary (`#FFFFFF`) — main content, cards, standard surfaces
- **Background (Secondary):** Surface Secondary (`#F9FAFB`) — alternate backgrounds, hover states, subtle grouping
- **Heading Text:** Text Primary (`#111827`) — all headings, primary information
- **Body Text:** Text Primary (`#111827`) — main body content, descriptions
- **Supporting Text:** Text Secondary (`#6B7280`) — captions, metadata, secondary information
- **Disabled / Tertiary:** Text Tertiary (`#9CA3AF`) — placeholder text, disabled content, lowest priority
- **Border (Subtle):** Border Subtle (`#E5E7EB`) — light component borders, dividers, grid lines
- **Border (Strong):** Border Strong (`#D1D5DB`) — input borders, card borders, clear separation

### Iteration Guide

1. **Always use `#2563EB` (Brand Indigo) for primary CTAs** — primary buttons, form submit, main actions. Do not vary primary action color by page.

2. **Apply 8px spacing discipline rigorously** — all padding, margin, and gaps must be multiples of 8 (8, 16, 20, 24, 32, 40, 48, 64px). No arbitrary pixel values.

3. **Font stack: Sora (headers) + Inter (body) + JetBrains Mono (metrics/code)** — respect these families for consistent professional personality. Fallback to system fonts.

4. **Typography hierarchy is strict:** Sora at 700 weight for H1–Display, Inter 600 weight for button labels/labels, Inter 500 weight for body, 400 weight for small text. Never invert weights.

5. **Use semantic color names, not generic "bright blue"** — Energy Orange for secondary actions, Performance Green for positive metrics, Alert Red for errors/warnings. Consistency matters.

6. **Every interactive element must have hover + focus states** — buttons/links get shadow/color change on hover, focus ring `2px solid #3B82F6` on focus. No element without feedback.

7. **Cards and containers default to 1px solid `#E5E7EB` border + `#FFFFFF` background** — add box-shadow only for elevation (L1–L4). No card without definition.

8. **Form labels are bold (600 weight), helpers/error text are secondary color (`#6B7280`) or error red (`#EF4444`)** — clear visual distinction between required input and supporting info.

9. **Modals use centered overlay (`rgba(0, 0, 0, 0.5)` background) with `#FFFFFF` content card** — max-width 500–600px desktop, responsive width mobile. Use L4 shadow (`0 20px 40px rgba(0, 0, 0, 0.15)`).

10. **Responsive: sidebar collapses to hamburger ≤1023px, grid reduces from 4→2→1 columns, padding reduces by 25% on mobile** — maintain touch targets ≥44px, all interactive elements accessible on all breakpoints.

11. **Data visualization: use `#2563EB` for primary series, `#FF8C42` for growth/trend, `#10B981` for positive deltas, `#EF4444` for negative deltas** — consistent metric interpretation across dashboards.

12. **Loading states use skeleton screens (Surface Secondary background + animated pulse)** — never show blank space. Error states show alert card with icon + message in red. Empty states show centered illustration + guidance.

13. **Toast notifications positioned bottom-right, L4 shadow, 4px left-border in semantic color** — success green, error red, warning orange, info blue. Auto-dismiss after 4–5 seconds.

14. **Text contrast minimum 4.5:1 for body, 3:1 for large text** — test with WCAG AAA standards. Text Primary (`#111827`) on Surface Primary (`#FFFFFF`) is safe.

15. **When in doubt, refer to the component styles section and spacing system** — this design system is comprehensive. No new patterns without design system alignment.