# 💕 Polaroid Wall — For Sophia

A Valentine's Day memory timeline built with React + Vite.

## Customize It

1. Open `src/PolaroidWall.jsx`
2. Edit the `memories` array with your real dates, titles, and captions
3. To add photos: replace the `<PhotoPlaceholder>` areas with `<img>` tags pointing to images in the `public/` folder

### Adding Photos

1. Drop your photos into the `public/photos/` folder (create it if needed)
2. In `PolaroidWall.jsx`, find the photo area div inside the `Polaroid` component and replace it with:

```jsx
<img
  src={`/photos/${memory.photo}`}
  alt={memory.title}
  style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }}
/>
```

3. Add a `photo` field to each memory object:

```js
{
  id: 1,
  date: "Jan 2024",
  title: "The day we met",
  caption: "One look and everything changed ✨",
  photo: "day-we-met.jpg",  // <-- add this
  rotation: -4,
  offset: { x: -8, y: 0 },
},
```

## Deploy to Vercel

### Option A: GitHub + Vercel (recommended)

1. Push this folder to a new GitHub repo
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Add New Project" → Import your repo
4. Vercel auto-detects Vite — just click "Deploy"
5. Done! Share the URL with Sophia 💝

### Option B: Vercel CLI

```bash
npm install -g vercel
npm install
vercel
```

Follow the prompts and you'll get a live URL.

## Run Locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`
