# GiftQuest - Perfume Quiz Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from luxury e-commerce platforms like Sephora and Jo Malone, combined with the clean interactivity of Typeform. The design should evoke sophistication, elegance, and sensory experience while maintaining excellent usability for the quiz flow.

## Core Design Principles
- **Sensory Elegance**: Visual design should evoke the refined, luxurious nature of premium perfumes
- **Focused Progression**: One question at a time with clear visual progression
- **Breathing Space**: Generous whitespace to reduce cognitive load and enhance focus
- **Smooth Transitions**: Gentle animations that feel premium, not distracting

## Typography System
**Primary Font**: Sora (Google Fonts)
- Headings (h1): 600 weight, 3xl to 5xl sizes
- Subheadings (h2-h3): 500 weight, xl to 2xl sizes
- Question Text: 500 weight, 2xl size

**Secondary Font**: Inter (Google Fonts)
- Body text: 400 weight, base to lg sizes
- Labels and hints: 400 weight, sm to base sizes
- Buttons: 500 weight, base size

## Layout System
**Spacing Units**: Tailwind spacing using 4, 6, 8, 12, 16, 24 as primary values
- Container max-width: max-w-4xl for quiz content
- Section padding: py-12 to py-24
- Card/Component spacing: p-6 to p-8
- Element gaps: gap-4 to gap-8

**Quiz Container**:
- Centered vertically and horizontally for each question
- Maximum width of 800px for optimal readability
- Generous padding on all sides (p-8 to p-12)

## Component Library

### Quiz Flow Components
**Question Cards**:
- Large, centered cards with subtle elevation
- Rounded corners (rounded-2xl)
- Question number indicator at top
- Question text prominent and centered
- Answer options displayed as large, tappable cards
- Progress bar fixed at top of screen

**Answer Options**:
- Grid layout: 2 columns on desktop, 1 column on mobile
- Each option as a card with hover elevation effect
- Sufficient padding for easy touch targets (p-6)
- Icon or image support for visual answers
- Clear selected state with subtle border treatment

**Progress Indicator**:
- Linear progress bar at screen top
- Shows current question number and total
- Smooth animated transitions between questions

### Results Components
**Results Display**:
- Hero section with recommended perfume
- Large product card with image placeholder
- Personality profile based on answers
- Secondary recommendations in grid (2-3 columns)
- Share buttons prominently displayed

### Admin Dashboard
**Analytics Cards**:
- Grid layout (grid-cols-1 md:grid-cols-3)
- Metric cards with large numbers
- Simple line/bar chart visualizations
- Response breakdown tables
- Clean, data-focused design

### Navigation
**Header**:
- Minimal header with logo centered
- Progress indicator integrated
- Exit quiz option (subtle, top-right)

**Footer**:
- Minimal on quiz pages
- Standard footer on landing/results pages
- Privacy and contact links

## Animations
**Transitions** (use sparingly):
- Question transitions: Gentle fade and slide (300ms)
- Answer selection: Subtle scale on hover (150ms)
- Progress bar: Smooth fill animation (400ms)
- Results reveal: Staggered fade-in for recommendations (200ms delay between items)

**No Background Animations**: Static, elegant backgrounds only

## Images

### Hero Section (Landing Page)
**Large hero image**: Yes - Elegant lifestyle image suggesting luxury perfumes
- Full-width background image with overlay
- Image should show: Perfume bottles in sophisticated setting, or abstract fragrance-inspired visuals
- Overlay: Subtle gradient to ensure text readability
- Positioned: Top of landing page, 70-80vh height
- CTA buttons: Blurred background treatment (backdrop-blur-sm bg-white/20)

### Quiz Questions
**Question Images**: Optional visual support
- Small icons or illustrations for certain question types
- Positioned: Above question text when used
- Style: Line art or minimal illustrations, not photographs

### Results Page
**Product Images**: Placeholder boxes for perfume recommendations
- Aspect ratio: 3:4 (portrait orientation)
- Positioned: Central in product cards
- Fallback: Elegant gradient placeholder

### Admin Dashboard
**No decorative images**: Data visualization only through charts and tables

## Page Structure

### Landing Page (5-6 sections):
1. Hero: Large image with quiz title and start CTA
2. About: Brief explanation of the quiz purpose
3. Features: 3-column grid of benefits
4. How It Works: Step-by-step process (3 steps)
5. Testimonials: 2-column grid with user feedback
6. Final CTA: Prominent start button

### Quiz Flow:
- Single question per screen
- Fixed progress bar at top
- Navigation buttons at bottom
- Clean, distraction-free layout

### Results Page:
- Hero with main recommendation
- Personality profile section
- Alternative recommendations grid
- Share/restart CTAs

### Admin Dashboard:
- Sidebar navigation (fixed)
- Main content area with metric cards
- Data tables and charts below metrics
- Filter controls at top of data sections

## Accessibility & Responsiveness
- High contrast for all text
- Keyboard navigation support for quiz flow
- Focus indicators on all interactive elements
- Mobile-first responsive breakpoints (sm, md, lg, xl)
- Touch-friendly button sizes (minimum 44x44px)

## Visual Treatment Notes
- Avoid vibrant colors in base design (designer will select palette)
- Maintain consistent border radius throughout (rounded-xl for cards, rounded-lg for buttons)
- Use subtle shadows for depth (shadow-sm to shadow-lg)
- Ensure proper spacing between interactive elements for easy clicking
- Quiz should feel focused and calming, not overwhelming