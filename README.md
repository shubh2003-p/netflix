# Netflix Application

A Netflix-style movie streaming app with user authentication and OMDb API integration.

## Features

- **Sign Up** – Create a new account with email, name, and password
- **Login** – Sign in with existing credentials
- **Movie Search** – Search and browse movies from OMDb API
- **Movie Details** – View full movie information (plot, cast, ratings)
- **Netflix-style UI** – Dark theme with responsive design

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. The app uses these environment variables (already set in `.env.local`):
   - `OMDB_API_KEY` – Your OMDb API key
   - `OMDB_BASE_URL` – https://www.omdbapi.com/

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Flow

1. Visit the app → redirected to **Login** page
2. Click "Sign Up" → create an account on **Sign Up** page
3. After signup → go to **Login** page
4. Log in → access the **Movies** dashboard
5. Search movies, browse results, click a movie for full details
6. Sign out to return to the login screen

## Tech Stack

- **Next.js 14** – React framework with App Router
- **TypeScript** – Type safety
- **Tailwind CSS** – Styling
- **OMDb API** – Movie data ([omdbapi.com](https://www.omdbapi.com/))
