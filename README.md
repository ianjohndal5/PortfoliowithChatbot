# Personal Website - Ian John L. Dal

A modern, refactored personal website for Ian John L. Dal, a 4th-year BSIT student.

## Features

- ✨ Modern, responsive design with gradient animations
- 🎨 Beautiful UI with Tailwind CSS
- 💬 Integrated Flowise chatbot
- 📱 Mobile-responsive navigation
- 🎯 Smooth scroll navigation
- 🌙 Dark mode support

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
personal-website/
├── public/           # Static assets (images, icons)
├── src/
│   ├── components/   # React components
│   │   ├── ui/       # UI components (shadcn/ui)
│   │   └── ProjectCard.tsx
│   ├── lib/          # Utility functions
│   ├── pages/        # Page components
│   ├── index.css     # Global styles
│   └── main.tsx      # Entry point
├── index.html        # HTML template
└── vite.config.ts    # Vite configuration
```

## Technologies Used

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React (Icons)
- Flowise (Chatbot)

## Chatbot

The website includes an integrated Flowise chatbot. The chatbot script is loaded in `index.html` and will automatically initialize when the page loads.

## License

Private project - All rights reserved

