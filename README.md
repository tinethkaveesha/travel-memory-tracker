# Travel Memory Tracker

A modern, interactive **React web application** that allows users to **visualize travel routes and personal memories** on a dynamic map.
Upload journeys, add notes by date and location, and explore real-world places across **Sri Lanka** with smart navigation and live location services.

---

## Features

### Interactive Map

* View travel routes on a live map
* Upload and display **KML/KMZ files**
* Smooth animations and route visualization

### Real-Time GPS

* Live location tracking using the **Geolocation API**
* “Follow Me” mode for navigation
* Accuracy radius indicator

### Navigation System

* Route generation with **distance, ETA, and directions**
* Turn-by-turn navigation support
* Multiple route options

### Smart Search

* Search locations including **cities, landmarks, and coordinates**
* Autocomplete suggestions
* Click results to navigate or save locations

### Live Places (Sri Lanka Focus)

* Dynamically displays:

  * Restaurants
  * Fuel stations
  * Hotels
  * Hospitals
  * Shops
* Appears based on **zoom level**, similar to Google Maps

### Notes System

* Add notes with:

  * **Title**
  * **Description**
  * **Date**
  * Optional **location**
* Edit and delete notes anytime

### Cloud Storage

* Store notes and routes using:

  * **Firebase** or **Supabase**
* Upload KML/KMZ files to cloud storage

---

## Data Policy

This application starts with a **clean empty state**.
All content is **user-generated only** with no sample data included.

---

## Tech Stack

### Frontend

* **React (Vite or Next.js)**
* **Tailwind CSS or Material UI**
* **React Leaflet or Google Maps API**

### Backend (Serverless)

* **Vercel Functions or Next.js API Routes**

### Database Options

* **Firebase Firestore + Storage**
* **Supabase (PostgreSQL + Storage)**
* **MongoDB Atlas (optional)**

### APIs

* **Google Places API or Mapbox API**
* **Geolocation API**

---

## Installation

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/travel-memory-tracker.git

# Navigate into project
cd travel-memory-tracker

# Install dependencies
npm install

# Run development server
npm run dev
```

---

## Environment Variables

Create a `.env` file:

### Firebase Example

```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project
VITE_FIREBASE_STORAGE=your_storage
VITE_FIREBASE_MSG_ID=your_msg_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Supabase Example

```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_KEY=your_key
```

**Important:** Never commit your `.env` file to GitHub.

---

## Deployment (Vercel)

1. Push your project to GitHub
2. Import the repository into **Vercel**
3. Add environment variables in project settings
4. Deploy

Automatic deployment will occur on every push.

---

## Project Structure

```
src/
 ├── components/
 │   ├── Map/
 │   ├── Notes/
 │   ├── Navigation/
 │   └── Search/
 ├── services/
 │   ├── firebase.js / supabase.js
 │   ├── notesService.js
 │   └── routesService.js
 ├── pages/
 ├── hooks/
 └── App.jsx
```

---

## Project Goal

This project is designed to function as a **personal digital travel companion** that:

* Tracks journeys
* Stores personal memories
* Provides navigation and exploration tools
* Combines mapping and journaling into a unified experience

---

## Future Improvements

* Offline support
* Image uploads for notes
* User authentication
* Route sharing
* Mobile application version
