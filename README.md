# Alaska Holiday Adventure 🎮

A retro NES-style interactive holiday card game featuring an Alaska road trip adventure with photos, videos, and nostalgic 8-bit vibes!

## ✨ Features

- 🎨 **Authentic NES Aesthetic** - Pixel-perfect 8-bit graphics and retro styling
- 🗺️ **Interactive Map** - Explore 9 Alaska locations + secret warp zones
- 📸 **Media Galleries** - Photo and video collections for each destination
- 🎵 **Chiptune Soundtrack** - Screen-specific retro music with seamless transitions
- 🔊 **Sound Effects** - Classic Mario-style coin, pipe, and completion sounds
- 🎮 **Multiple Controls** - Keyboard navigation and mouse/touch support
- 📱 **Mobile Optimized** - Fully responsive with landscape mode support
- 👥 **Character Selection** - Choose from 5 unique travelers
- 🎯 **Progress Tracking** - Visit all locations to complete the adventure (0/10 → 10/10)

## 🎮 How to Play

### Title Screen
- Click **"PRESS START"** or press **Enter** to begin
- Animated van drives across the snowy landscape

### Character Select
- Use **← →** arrow keys or **hover** with mouse to browse characters
- Press **Enter** or **click** to select your traveler
- Each character has unique sizing (Eloise is shorter, Stephen is tallest, Odie is half-size)

### Map Screen
- **Click location pins** to travel and view photos/videos
- **Green pipes** are secret warp zones with holiday messages
- **← →** keys navigate through photo galleries
- **ESC** closes the photo viewer
- Track your progress in the top-right corner
- **← BACK** button returns to character selection

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to play!

## 📁 Project Structure

```
nes-game/
├── app/
│   ├── page.tsx          # Main game component with all screens
│   ├── layout.tsx        # Root layout with metadata
│   └── globals.css       # Global styles and animations
├── components/
│   └── theme-provider.tsx
├── lib/
│   └── utils.ts
├── public/
│   ├── audio/            # Background music (title, characters, map, locations, warp)
│   ├── sfx/              # Sound effects (coin, pipe, world clear)
│   ├── characters/       # Character sprites and background
│   ├── locations/        # 9 location folders with photos/videos
│   ├── map/              # Map assets (animals, cursors, boat)
│   └── title/            # Title screen background and van sprite
├── .gitattributes        # Git LFS configuration for video files
└── package.json
```

## 🎯 Locations

1. **Anchorage** - Gateway city and home of friend Dan Sipin
2. **Hatcher Pass** - Mountain roads, mining town, alpine beauty
3. **Portage Valley** - Glacier views, turquoise water, salmonberry foraging
4. **Whittier** - Tunnel town with dramatic fjords
5. **Kenai Fjords NP** - Glaciers, wildlife, beautiful scenery
6. **Seward** - Bustling port town with fjords and art
7. **Homer** - Explored the Spit at the world's edge
8. **Wrangell–St. Elias NP** - Largest national park in America
9. **Valdez** - 250 million pink salmon return annually

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.7 (Turbopack)
- **React:** 19.2.1
- **TypeScript:** 5.0.2
- **Styling:** Tailwind CSS 3.4.1
- **Animations:** Framer Motion 11.15.0
- **Icons:** Lucide React
- **Font:** Press Start 2P (Google Fonts)
- **Video Handling:** Git LFS for large .mp4 files

## 🎨 Design Features

- **16:9 Letterbox** - Maintains perfect aspect ratio on all devices
- **Touch Detection** - Smart mobile/desktop differentiation
- **Custom Cursors** - Character-based cursors on desktop
- **Animated Elements** - Bouncing van, swimming orca, flying birds, moving ferry
- **Retro Effects** - Scanlines, pixel-perfect rendering, CRT-style borders
- **Responsive Modals** - Compact UI for mobile landscape mode

## 🔧 Development Notes

- Videos are tracked with **Git LFS** (see `.gitattributes`)
- Mobile optimizations use touch capability detection, not just screen width
- All coordinates are percentage-based for perfect scaling
- Audio files use `.ogg` format for better compression
- Character sizes are individually customized for personality

## 📝 License

MIT

---

**Made by [yasshz](https://yasshz.vercel.app)** 🎮
