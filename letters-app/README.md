# Letters ✦

A premium letter-writing feature — write emotional letters, add stickers, pick themes, send anonymously or publicly.

## Stack
- Frontend: React + Vite + Tailwind CSS + react-konva
- Backend: Node.js + Express
- Database: MongoDB

## Run locally

### 1. Backend
```bash
cd server
npm install
# edit .env with your MONGO_URI
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`, proxies `/api` to `http://localhost:4000`.

## Integrate into existing React app

Copy `client/src/components/` and `client/src/pages/LettersPage.jsx` into your project, then add the route:

```jsx
import LettersPage from "./pages/LettersPage";

// in your router
<Route path="/letters" element={<LettersPage />} />
```

Make sure `react-konva` and `konva` are installed, and your backend is running.

## Folder structure
```
letters-app/
├── client/
│   └── src/
│       ├── components/
│       │   ├── LetterCanvas.jsx   # konva canvas + ruled paper
│       │   ├── StickerPanel.jsx   # emoji sticker picker
│       │   └── Toolbar.jsx        # theme/font/toggle controls
│       └── pages/
│           └── LettersPage.jsx    # main page + public feed
└── server/
    ├── models/Letter.js
    ├── routes/letters.js
    └── server.js
```
