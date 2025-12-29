# ML Learning Guide

A single-page, friendly academic introduction to machine learning concepts with interactive knowledge checks.

## Features
- Micro-lessons with instant checks
- Scenario lab with guided feedback
- Visual explainers for core concepts
- Knowledge check quiz with scoring
- Searchable glossary

## Tech Stack
- React
- Vite

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build:
   ```bash
   npm run preview
   ```

## Deployment (GitHub Pages)
1. Push to the `main` branch. The GitHub Actions workflow will build and deploy.
2. In the repo settings, enable GitHub Pages:
   - Settings → Pages → Build and deployment → Source: GitHub Actions
3. Your site will be available at:
   - `https://<username>.github.io/ml-learning-guide/`

Notes:
- The Vite base path is set to `/ml-learning-guide/` for production builds, which matches the project site URL.
- Local dev uses `/` as the base path.

## Project Structure
- `index.html` - App shell
- `src/main.jsx` - React entry point
- `src/App.jsx` - Single-page layout and interactivity
- `src/index.css` - Visual system and layout styles
