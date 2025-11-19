# Digital Wedding Invitation Website

## Overview
A modern, elegant, mobile-first digital wedding invitation built with React and Tailwind CSS. Features a single-page design with smooth scrolling, interactive elements, and localStorage persistence.

## Design Features
- **Color Scheme**: Modern minimalist with beige (#F5F1E8) and sage green (#A8B89F)
- **Typography**: Cormorant Garamond (serif) for headings, Inter (sans-serif) for body
- **Layout**: Single-page vertical scroll with glassmorphism navigation
- **Animations**: Smooth fade-in effects, hover transitions, and micro-interactions

## Sections

### 1. Hero Section
- Couple names: Sarah & Michael
- Wedding date: Saturday, December 16th, 2025
- "Open Invitation" button with smooth scroll
- Elegant gradient background

### 2. Couple Section
- Two profile cards with photos
- Bride (Sarah Elizabeth) and Groom (Michael James)
- Hover effects and smooth transitions

### 3. Event Details
- Timeline design with Akad Nikah and Wedding Reception
- Venue information: The Garden Estate
- Embedded Google Maps with hover effects
- "Open Google Maps" button

### 4. Gallery Section
- Masonry grid layout (6 placeholder images)
- Lightbox viewer (click to expand)
- Smooth zoom effects

### 5. RSVP Section (Private)
- Form fields: Name, Attendance (Yes/No), Message
- Data stored in localStorage
- Success state after submission
- Prevents duplicate submissions

### 6. Guest Wishes Section (Public)
- Chat-style message display
- Avatar initials for each guest
- Timestamp for each message
- Auto-scroll to latest message
- Data persisted in localStorage

### 7. Closing Section
- Thank you message
- Footer with copyright

## Interactive Components

### Bottom Navigation
- **Floating glassmorphism bar** with 6 buttons:
  - Home, Couple, Event, Gallery, RSVP, Wishes
- Auto-hides on scroll down, shows on scroll up
- Active section highlighting
- Smooth scroll to sections (NO ROUTING)

### Music Player
- Floating circular button (top-right)
- Play/Pause toggle with animated ripple effect
- User-initiated (no autoplay)
- Placeholder audio path: `/music/wedding-song.mp3`

## Special Features

### URL Parameter Support
- Use `?guest=Name` to prefill guest name
- Example: `http://localhost:3000?guest=John%20Doe`
- Name auto-fills in both RSVP and Wishes forms

### localStorage Persistence
- RSVP responses saved in `wedding_rsvps`
- Guest wishes saved in `wedding_wishes`
- Data survives page refresh
- Prevents duplicate RSVP submissions

## Technical Implementation

### Tech Stack
- React 19
- Tailwind CSS
- shadcn/ui components
- Lucide React icons

### Components Structure
```
/components
├── WeddingInvitation.jsx (Main container)
├── BottomNavigation.jsx
├── MusicPlayer.jsx
└── /sections
    ├── HeroSection.jsx
    ├── CoupleSection.jsx
    ├── EventSection.jsx
    ├── GallerySection.jsx
    ├── RSVPSection.jsx
    ├── WishesSection.jsx
    └── ClosingSection.jsx
```

### Key Features
- Single-page application (no routing)
- Smooth scroll behavior
- Mobile-first responsive design
- Glassmorphism UI elements
- localStorage for data persistence
- URL parameter handling

## How to Customize

### Replace Placeholder Images
1. Update couple photos in `CoupleSection.jsx`
2. Update gallery images in `GallerySection.jsx`
3. Add hero background if needed in `HeroSection.jsx`

### Update Wedding Details
1. Names: Edit `HeroSection.jsx` and `ClosingSection.jsx`
2. Date: Update in `HeroSection.jsx` and `EventSection.jsx`
3. Venue: Modify venue details in `EventSection.jsx`
4. Google Maps: Replace iframe embed URL

### Add Music File
1. Place audio file in `/public/music/wedding-song.mp3`
2. Or update path in `MusicPlayer.jsx`

### Color Customization
All colors are defined using Tailwind classes:
- Primary: `bg-[#A8B89F]` (sage green)
- Background: `bg-[#F5F1E8]` (beige)
- Text: `text-[#5A6F5C]` (dark green)

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Backend Integration
Currently using localStorage (mock data). To integrate with Supabase:
1. Install Supabase client
2. Replace localStorage calls in RSVPSection and WishesSection
3. Add API endpoints for CRUD operations
4. Update data fetching logic

## Notes
- No backend required for current implementation
- All data stored in browser localStorage
- Perfect for sharing via URL with personalized guest names
- Fully responsive and mobile-optimized
