# Abhishek Yadav — MERN Stack Developer

A recruiter focused, multi-page portfolio built with a conventional MERN layout and a responsive React + Tailwind CSS client.

## Project structure

```text
client/                  React, Vite, Tailwind CSS frontend
  public/                Profile photo and DSA certificate
  src/                   Pages, shared layout, styles
server/                  Node.js + Express API
  src/config/             MongoDB connection
  src/middleware/         API error handling
  src/models/             Mongoose schemas
  src/routes/             REST API routes
```

## Run locally

1. Install Node.js 20 or newer.
2. From the project root, install the three package groups:

   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

3. To start both the website and API, run:

   ```bash
   npm run dev
   ```

The client runs at `http://localhost:5173`; the API runs at `http://localhost:5000`. Vite forwards `/api` requests to the API while developing. The website starts without a MongoDB connection, but contact message storage stays unavailable until MongoDB is configured. To enable it, copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.

## Deploy

- **MongoDB Atlas:** Create a database and use its connection string as `MONGODB_URI`.
- **Render API:** Create a web service with root directory `server`, build command `npm install`, and start command `npm start`. Set `MONGODB_URI` and `CLIENT_URL` to your database URI and deployed client origin.
- **Vercel client:** Import the repository with root directory `client`, build command `npm run build`, and output directory `dist`. Set `VITE_API_URL` to the deployed Render API origin, with no trailing slash.

The Vercel and Render deployment files are included as starting points. Add secrets in each host's environment settings; never commit `.env` files.

## Pages

Home, About (including Education), Skills, Work (projects and problem solving), and Contact. MERN architecture is covered in the Home and Skills sections. The profile photo, DSA certificate, resume, project descriptions, and profile links come from the supplied materials. Only MediMate has a live project URL in the source material. The LeetCode page and 300+ solved count are provided by Abhishek.
