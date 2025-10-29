# Prep AI - Comprehensive Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from LeetCode and HackerRank's professional learning platforms, optimized for focused coding practice and systematic learning. The design emphasizes clarity, efficiency, and minimal cognitive load to support intensive study sessions.

**Key Design Principles**:
- Information clarity over visual flourish
- Consistent, predictable patterns for reduced learning curve
- Progressive disclosure of complexity
- Clear visual hierarchy for content scanning

## Typography System

**Font Stack**: Inter for UI elements, Roboto for code-adjacent text
- **Page Titles**: 32px/2rem, font-weight: 700
- **Section Headers**: 24px/1.5rem, font-weight: 600
- **Card Titles**: 18px/1.125rem, font-weight: 600
- **Body Text**: 16px/1rem, font-weight: 400, line-height: 1.5
- **Small Text/Labels**: 14px/0.875rem, font-weight: 500
- **Code/Mono Content**: Roboto Mono, 14px/0.875rem

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 8, 12, 16** (p-2, m-4, gap-8, py-12, px-16)
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-8
- Element margins: m-2 to m-4

**Container Strategy**:
- Main content: max-w-7xl with px-4 md:px-8
- Question view: max-w-6xl for reading comfort
- Dashboard cards: Grid system with responsive columns

**Grid Patterns**:
- Dashboard: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for stats cards
- Question bank: `grid-cols-1 lg:grid-cols-4` (sidebar + content split)
- Progress indicators: Flex layouts with gap-8

## Color System (User-Specified)
The user has provided a specific color palette:
- Primary: #1976D2 (professional blue)
- Secondary: #4CAF50 (success green)
- Accent: #FF9800 (highlight orange)
- Background: #F5F5F5 (light grey)
- Text: #212121 (dark grey)
- Cards: #FFFFFF (white)

**Theme Toggle**: Implement dark/light mode with persistent user preferences. Dark mode should invert backgrounds while maintaining color relationships and contrast ratios.

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed position with shadow-sm on scroll
- Height: h-16
- Logo + primary navigation links + user profile dropdown + theme toggle
- Mobile: Hamburger menu with slide-out drawer

### Question Bank Interface
**Sidebar Filter Panel** (1/4 width on desktop):
- Topic categories with nested checkboxes
- Difficulty chips (Easy/Medium/Hard) with color coding
- Progress indicators per topic
- Sticky positioning on scroll

**Question List** (3/4 width):
- Card-based layout with p-4 spacing
- Each card shows: title, difficulty badge, topic tags, completion status
- Hover state: subtle shadow elevation
- Clickable entire card area

### Question View
**Split Layout**:
- Left panel (55%): Question description with clear sections (Problem, Examples, Constraints)
- Right panel (45%): Code editor for DSA / input field for aptitude
- Responsive: Stack vertically on mobile

**Action Bar**:
- Fixed bottom bar with: "Get Hint", "Submit", "View Solution" buttons
- AI assistance button prominently placed
- Timer/streak indicator in corner

### Progress Dashboard
**Stats Cards Grid**:
- Circular progress rings showing completion percentage
- Large number display with descriptive label below
- Use primary color for fills, background color for track
- Icons from Heroicons for visual anchors

**Streak Display**:
- Prominent calendar-style streak counter
- Current streak number with fire emoji/icon
- Best streak comparison
- Daily goal progress bar below

### AI Interaction Panel
**Hint System**:
- Progressive disclosure: Level 1, 2, 3 hints
- Expandable accordion cards with p-6 padding
- Gemini branding/attribution subtle in corner
- "Request Next Hint" button when applicable

**Explanation View**:
- Step-by-step breakdown with numbered sections
- Code snippets with syntax highlighting
- Complexity analysis clearly separated
- "Regenerate Explanation" option

### Form Elements
**Input Styling**:
- Border: 2px solid with focus ring
- Padding: px-4 py-2
- Rounded corners: rounded-lg
- Clear error/success states with color + icon

**Buttons**:
- Primary: Filled with primary color, white text, px-8 py-2
- Secondary: Outlined with 2px border, hover fill
- Danger: Outlined with red, for reset actions
- All buttons: rounded-lg, font-weight: 600

### Cards
**Standard Card**:
- Background: white (light mode)
- Border: 1px solid or shadow-md (choose one consistently)
- Padding: p-6
- Rounded: rounded-xl
- Hover: shadow-lg transition

## Images
**Hero Section** (Landing/Home page):
- Full-width hero with gradient overlay (primary blue to transparent)
- Hero image: Students studying/coding, professional environment
- Dimensions: min-h-[500px] on desktop
- Buttons on image: Use backdrop-blur-md with semi-transparent background

**Dashboard Icons**:
- Use Heroicons throughout for consistency
- Topic icons: code-bracket, calculator, chart-bar, etc.
- Status icons: check-circle (completed), clock (in progress)

**Empty States**:
- Illustration-style graphics for empty question lists
- Placeholder image for "No progress yet" states

## Accessibility & Interactions
- Maintain WCAG AA contrast ratios across all themes
- Focus indicators: 2px outline with primary color
- Keyboard navigation fully supported
- Loading states: Subtle skeleton screens, no spinners
- Toast notifications: Top-right corner, 4s auto-dismiss
- Minimal animations: Only smooth transitions (200ms ease) for state changes, no decorative animations

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)
- Question view sidebar collapses to top tabs on mobile