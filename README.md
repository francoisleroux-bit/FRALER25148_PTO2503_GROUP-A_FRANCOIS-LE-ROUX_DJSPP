# NoSkip

NoSkip is a responsive podcast browsing and listening app built with React.  
It allows users to discover shows, explore seasons and episodes, play podcast audio in a persistent global footer player, and save favourites across sessions.

---

## What Kind of App This Is

NoSkip is a **single-page podcast web app** focused on practical user experience:

- Browse podcast shows in a clean card layout
- Explore details for each show
- Play episode audio with a global player that stays available
- Save favourite shows and episodes
- Switch between light and dark theme
- Use it comfortably on desktop and mobile

The app is designed for smooth navigation and continuous listening without losing playback controls between pages.

---

## How to Use NoSkip

## 1. Home Page

On the home page, you can:

- View **Recommended Shows** in a center-focused carousel with arrows
- Scroll through shows and open a show’s detail page
- Filter by genre
- Sort shows by:
  - Recently Updated
  - A–Z
  - Z–A
- Use search (from the header) to find shows

## 2. Show Detail Page

When you open a show:

- You see the main hero image and show information
- You can switch seasons from the season picker
- You can browse episodes for the selected season
- You can click **Play** on an episode to start audio
- You can click the **heart** on an episode to favourite it

## 3. Global Audio Player (Footer)

Once an episode starts, a fixed footer player appears:

- Play / Pause
- Timeline scrub (seek)
- Current time + duration
- Close player

The player is global, so it stays available while moving around the app.

## 4. Favourites

You can favourite:

- Shows (from show cards)
- Episodes (from episode rows)

Favourites are saved to local storage and available again on your next visit.

## 5. Theme Toggle

Use the header theme toggle to switch Light/Dark mode.  
Your selection is remembered across reloads.

---

## What We Built

We built a complete React app with route-based pages, context-based state, custom UI components, and persistence:

- **Home page experience**
  - Recommended carousel
  - Show card design and hover behavior
  - Filtering, sorting, and search support
- **Show detail experience**
  - Hero section
  - Genre / metadata display
  - Season selection
  - Episode list
- **Playback system**
  - Centralized audio state in context
  - Single active playback model
  - Practical footer controls
- **Favourites system**
  - Show favourites
  - Episode favourites with unique episode keying
  - Local persistence
- **Theme system**
  - Light/Dark mode support
  - Persisted theme preference
- **Responsive behavior**
  - Mobile-friendly controls and layouts
  - Carousel arrow behavior for smaller screens

---

## Tech Stack

- **React** (with Vite)
- **React Router** (page routing)
- **Context API** for:
  - Audio state
  - Theme state
  - Favourites state
- **Custom CSS** (`src/styles.css`)
- **Podcast API**:  
  `https://podcast-api.netlify.app`

---

## Project Structure

```text
src/
  api/
    podcastApi.js
  components/
    Podcasts/
      ShowCard.jsx
      EpisodeCard.jsx
      SeasonPicker.jsx
    UI/
      GlobalPlayer.jsx
      Header.jsx
      ThemeToggle.jsx
      HeartButton.jsx
      SearchExpand.jsx
      Loading.jsx
      Error.jsx
  context/
    AudioContext.jsx
    FavouritesContext.jsx
    ThemeContext.jsx
  pages/
    HomePage.jsx
    ShowDetailPage.jsx
    FavouritesPage.jsx
  styles.css
```

---

## Local Development

### Install dependencies:

- npm install
- npm run dev

---

## Notes on Behavior

The app uses one global audio player at a time (single active source).

- Favourites persist via localStorage.
- Theme preference persists via localStorage.
- Episode favourite IDs are scoped to avoid accidental multi-heart toggles.

---

## Presentation

https://www.veed.io/view/52f613ce-28f5-4756-8340-29714ad4d3cc?source=editor&panel=share

## Summary

NoSkip is a full responsive podcast browsing + listening app with:

- Discovery (home + recommended)
- Exploration (show details + seasons + episodes)
- Playback (global practical footer player)
- Personalization (favourites + dark mode)
- Responsive UX across desktop and mobile
