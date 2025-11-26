🚀 NASA APOD Viewer

A clean Next.js + React app that fetches and displays random NASA Astronomy Pictures of the Day (APOD) with title, date, explanation, and HD image. Refresh for a new random photo.

🌐 API

Endpoint:

https://api.nasa.gov/planetary/apod


Parameters:

api_key — Your NASA API key

count=1 — Fetch 1 random image

Example Response:

{
  "date": "2024-11-25",
  "title": "The Sombrero Galaxy",
  "explanation": "A beautiful galaxy...",
  "hdurl": "https://apod.nasa.gov/apod/image/2411/sombrero_hd.jpg"
}

⚡ Features

Random NASA APOD with HD image

Title, date, and explanation

Refresh button to load a new photo

Fully responsive & light/dark theme

🖥 Usage
git clone <repo>
npm install
npm run dev


Open localhost:3000

Click the refresh icon to get a new NASA photo

💡 Tech

Next.js + React

TypeScript

Next.js Image component for responsive images

React Icons for refresh button

CSS variables for light/dark theme