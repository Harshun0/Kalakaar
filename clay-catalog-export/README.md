# 3D Clay Diorama Catalog & Showcase Component

A production-ready, claymorphic 3D diorama catalog monolith with tactile clay figurines, interactive sidebar filters, perspective tilt physics, and video reel preview popups.

---

## 📁 Package Contents

```
clay-catalog-export/
├── ClayDioramaCatalog.jsx    # Complete React component (filters, 3D toggle, modal reel)
├── clay-diorama.css          # Dedicated claymorphism, 3D transform & lighting CSS
├── README.md                 # Integration & setup documentation
└── assets/                   # High-resolution 3D clay figurines and props
    ├── clay_fashion.jpg      # Indian fashion creator
    ├── clay_tech.jpg         # Tech reviewer with AR headset & laptop
    ├── clay_fitness.jpg      # Athleisure wellness creator
    ├── clay_beauty.jpg       # Editorial skincare / beauty creator
    ├── clay_travel.jpg       # Travel / drone creator
    ├── clay_food.jpg         # Food & cafe ASMR creator
    ├── clay_podcast.jpg      # Podcast host with studio mic
    ├── clay_rack.jpg         # Minimal wooden clothing rack prop
    ├── clay_bag.jpg          # Clay leather designer tote bag prop
    └── clay_sneakers.jpg     # Chunky street sneakers prop
```

---

## 🚀 How to Use in Another Website

### 1. Copy Assets
Copy all images from `assets/` into your project's public folder:
- **Next.js (App Router)**: `public/assets/creators/`
- **Vite / React SPA**: `public/assets/creators/` (or update image import paths in `ClayDioramaCatalog.jsx`)

### 2. Copy the Component and CSS
- Place `ClayDioramaCatalog.jsx` into your `components/` directory.
- Place `clay-diorama.css` into your styles directory (e.g., `app/styles/` or `src/styles/`).

### 3. Import and Render
```jsx
import ClayDioramaCatalog from '@/components/ClayDioramaCatalog';
import '@/app/styles/clay-diorama.css';

export default function Page() {
  return (
    <main>
      <ClayDioramaCatalog />
    </main>
  );
}
```

---

## ✨ Features Included

1. **3D Clay Monolith Architecture**:
   - Multi-depth isometric tilt (`rotateY(-14deg) rotateX(4deg)`).
   - Deep clay cubbies with beveled edges, soft interior ambient occlusion, and warm backlighting.
   - 2D / 3D view toggle button directly in the UI.

2. **Full Functional Filter Sidebar**:
   - **Category Dropdown**: Filter by Fashion, Tech, Fitness, Beauty, Travel, Culinary, Podcast, or All Talent.
   - **Price Range Filter**: Quick-toggle between All Budgets, Under ₹10,000, and ₹10,000 - ₹25,000+.
   - **Format Pills**: Filter by 9:16 Reels, YouTube Videos, and Stills & UGC.
   - **City Chips**: Filter talent by Mumbai, Delhi NCR, Bengaluru, Pune, Jaipur, etc.
   - **Traffic Lights & Reset**: Working macOS-style traffic lights (Red = Reset filters, Yellow = Minimize sidebar, Green = 3D toggle).

3. **Interactive Cell Behaviors**:
   - Hover parallax pop-out with elevation shadows.
   - "Watch Reel" modal overlay with animated video player and direct WhatsApp hiring action.
   - Zero external 3D engine dependencies (pure CSS 3D transforms + modern HTML5).

---

## 🎨 Customizing Catalog Items
Open `ClayDioramaCatalog.jsx` and edit the `CATALOG_ITEMS` array at the top of the file to add, remove, or update creators, images, badges, pricing, and links.
