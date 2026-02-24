

# SkillSwap — Complete Build Plan

## Design Foundation
- **Color system**: Soft Cream (#FAF7F2) background, Burnt Orange (#F97316) primary, Deep Indigo (#4338CA) secondary, Muted Teal (#0EA5A4) accent, Warm Gold (#FACC15) highlight
- **Typography**: Space Grotesk for headings, Manrope for body text
- **Style**: Rounded corners (rounded-2xl), soft shadows, warm gradients, no dark theme
- **Animations**: Framer Motion for page transitions, card hover lifts, modal pops, and count-up stats

---

## Pages & Features

### 1. Landing Page
- **Hero section** with "Swap Skills. Grow Together." headline, gradient background, floating abstract blobs, and two CTA buttons
- **How It Works** — 3-step illustrated section (Create Profile → Request Swap → Grow Together)
- **Featured Skills** — Animated card grid showcasing example users (React Developer, Graphic Designer, Photographer, Video Editor)
- **AI SkillMentor intro** — Friendly section with demo chat bubble UI introducing the AI assistant
- **Footer** — Warm minimal footer with links and social icons

### 2. Authentication (Mock)
- **Register page** — Name, Email, Password in a centered soft card
- **Login page** — Email, Password with redirect to Dashboard on success
- JWT token stored in localStorage, ProtectedRoute wrapper for authenticated pages

### 3. Dashboard
- Welcome message: "Welcome back, {username} 👋"
- **Stats cards** with animated counters: Total Swaps, Accepted, Completed, Pending
- **Quick action buttons**: Create Swap, View Received, View Sent

### 4. Swap System
- **Create Swap** — Form with user selector, offered skill, requested skill
- **Received Swaps** — List of incoming swap requests with Accept/Reject buttons
- **Sent Swaps** — List of outgoing swaps with Cancel/Complete actions
- **Swap Detail** — Full swap info with rating form for completed swaps

### 5. Rating & Reviews
- Interactive star rating component (1–5 stars with hover)
- Review text area, submits to mock API

### 6. AI SkillMentor Panel
- Floating button (bottom-right corner)
- Slide-over chat panel with warm bubble UI
- Mock AI responses to skill suggestion queries

### 7. Profile Page
- User info: name, email, total swaps, average rating, completed swaps
- Reviews received list
- Avatar upload placeholder

---

## Shared Components
- Sticky Navbar with mobile hamburger menu
- Reusable Card, Badge (status colors), Modal, Toast, and Loader components
- Button variants: primary (orange), secondary (indigo), ghost
- Protected route wrapper

## Technical Approach
- All data is **mock/hardcoded** — structured so a real backend can be plugged in later via service files
- Organized folder structure: `/components`, `/pages`, `/context`, `/services`, `/hooks`, `/utils`
- React Router for all navigation
- Context API for auth state
- Framer Motion for animations
- Mobile-first responsive design throughout

## Bonus Touches
- Skill badges on user cards
- Swap success confetti animation
- Soft ambient background patterns

