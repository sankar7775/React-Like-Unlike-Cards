# React Like/Unlike Cards

A responsive React mini-project demonstrating reusable components, props and independent component state with the `useState` Hook.

## Features
- Reusable `Card` component receives its title and content through props.
- Each card starts with **Not liked** and a **Like** button.
- Clicking Like changes only that card to **Liked** and changes the button to **Unlike**.
- Clicking Unlike restores the initial state.
- Responsive layout for mobile and desktop.

## Tech stack
- React
- JavaScript
- Vite
- CSS

## Run locally
```bash
npm install
npm run dev
```

Create a production build:
```bash
npm run build
```

## Project structure
```
src/
  components/
    Card.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

## GitHub Pages
The Vite base path is configured for this repository in `vite.config.js`. GitHub Actions builds the app and deploys the `dist` folder to GitHub Pages.

## Learning goals
- Pass different values from a parent component to child components using props.
- Use `useState(false)` to initialise a boolean state.
- Toggle state with `setLiked(current => !current)`.
- Keep each card's state independent by declaring the Hook inside the Card component.
