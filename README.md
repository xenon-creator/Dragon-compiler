# Dragon Compiler

A cyberpunk-themed online multi-language code compiler platform with a Linux hacker aesthetic.

## Features

- 🎨 Cyberpunk terminal aesthetic with neon green accents
- 💻 Monaco Editor with syntax highlighting
- ⌨️ Terminal-style command interface
- 🔒 Secure Docker-based sandbox execution
- 🚀 Fast code execution (Python, JavaScript, C++, Java)
- 📱 Fully responsive design
- ✨ Smooth animations with Framer Motion

## Quick Start

### Prerequisites

- Node.js 18+
- Docker (for code execution)
- npm or yarn

### Installation

```bash
# Clone and install dependencies
npm install

# Or install separately
cd frontend && npm install
cd ../backend && npm install
```

### Development

```bash
# Run both frontend and backend
npm run dev

# Or run separately
npm run dev:frontend  # http://localhost:5173
npm run dev:backend  # http://localhost:3001
```

### Build

```bash
npm run build
```

## Usage

### Terminal Commands

```
help     - Show available commands
langs    - List available languages
use <lang> - Switch language (python, javascript, cpp, java)
run      - Execute code
clear    - Clear terminal history
```

### Keyboard Shortcuts

- `Ctrl + Enter` - Execute code

## Project Structure

```
dragon-compiler/
├── frontend/           # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
├── backend/           # Node.js backend
│   ├── src/
│   │   ├── routes/
│   │   └── services/
│   └── package.json
└── package.json
```

## Environment Variables

```env
PORT=3001
NODE_ENV=development
```

## Tech Stack

### Frontend
- React + TypeScript
- Vite
- TailwindCSS
- Monaco Editor
- Framer Motion
- Zustand
- React Router
- xterm.js ready

### Backend
- Node.js + Express
- Docker sandbox execution
- REST API

## License

MIT