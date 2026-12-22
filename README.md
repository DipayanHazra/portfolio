# Dipayan Hazra · Portfolio

One-page full-stack portfolio: frosted glass over a video background, with a zero-dependency Node backend.

## Run
    npm start
Then open http://localhost:3000 (Node 18+).

## Structure
    server.js          static files, /api/contact, /api/repos
    public/index.html  markup
    public/style.css   styles
    public/script.js   behaviour
    public/bg.mp4      background video
    data/              contact messages (ignored by git)

## Hosting
Use a Node host with a persistent disk. Static hosts such as GitHub Pages do not run the backend.
