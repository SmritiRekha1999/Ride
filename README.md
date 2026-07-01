# 🚗 Ride

A real-time, full-stack ride-hailing platform built with the MERN stack — inspired by Uber's core booking and live-tracking experience, built from scratch with Socket.io-powered real-time location updates and Google Maps integration.

**Live demo:** [ride-orcin-six.vercel.app](https://ride-orcin-six.vercel.app)
**Backend API:** [ride-domn.onrender.com](https://ride-domn.onrender.com)

> ⚠️ The backend is hosted on Render's free tier, which spins down after 15 minutes of inactivity. The first request after a period of no traffic may take 30–50 seconds to respond while the server wakes up — this is expected, not a bug.

---

## Overview

Ride is a two-sided marketplace app supporting separate **Rider** and **Driver** experiences under one codebase, connected in real time. Riders book trips with live fare estimation via Google Maps; drivers receive ride requests, accept or decline them, and their live location streams to the rider's screen throughout the trip — from pickup to drop-off.

---

## Features

### Rider
- Register/login with role-based routing
- Book a ride with autocomplete pickup/drop location search (Google Places API)
- Live, distance-based fare estimation before booking
- Real-time driver location tracking on the map — before pickup and during the trip
- Live ETA updates
- Ride status flow: finding driver → driver en route → ride in progress → completed
- Trip summary with fare breakdown on completion

### Driver
- Register/login with role toggle
- Go online/offline to receive ride requests
- Incoming ride request card with pickup/drop and fare, accept or decline
- Live self-location tracking on their own map while en route and during the trip
- Start Ride / Complete Ride flow with live ETA

### Real-time & Maps
- Socket.io-powered live location broadcasting between driver and rider
- Google Maps Directions API for real route calculation (not straight-line distance)
- Dynamic route redraw: shows driver → pickup before the ride starts, then pickup → drop once the ride is underway
- Custom map markers with a moving vehicle icon

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router |
| Real-time (client) | Socket.io-client |
| Maps | Google Maps JavaScript API, Places Autocomplete, Directions Service |
| Backend | Node.js, Express |
| Real-time (server) | Socket.io |
| Database | MongoDB (Atlas) with Mongoose |
| Auth | JWT, bcrypt |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

---

## How It Works

**Live tracking pipeline:** The driver's browser samples location updates (either from the Directions API's route path once a ride starts, or an interpolated path toward pickup beforehand) and emits them over a Socket.io connection scoped to that ride's room. The rider's client listens on that same room and repositions the map marker on every update — with the map's own marker following independently on the driver's side, so both parties see live movement without polling the server.

**Fare calculation:** Computed from the real driving distance returned by Google's Directions API (not straight-line distance), applied against a base fare + per-km rate.

**Route phases:** The map's route line isn't static — it recalculates depending on ride phase, drawing driver-to-pickup before the trip starts and pickup-to-drop once it's underway, so the visual always matches what's actually happening.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- A MongoDB Atlas cluster (or local MongoDB instance)
- A Google Maps API key with **Maps JavaScript API**, **Places API**, and **Directions API** enabled

### Installation

```bash
git clone https://github.com/SmritiRekha1999/Ride.git
cd Ride
```

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### Environment Variables

Create a `.env` file in `server/`:
```
MONGO_URI=
JWT_SECRET=
PORT=5000
CLIENT_URL=
```

Create a `.env` file in `client/`:
```
VITE_API_URL=
VITE_SOCKET_URL=
VITE_GOOGLE_MAPS_API_KEY=
```

### Running Locally

In two separate terminals:

```bash
# Terminal 1 — backend
cd server
npm run dev
```

```bash
# Terminal 2 — frontend
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Project Structure

```
Ride/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # Rider, Driver, Map, and Shared components
│   │   ├── context/         # Auth and Socket context providers
│   │   ├── hooks/           # Custom hooks (geolocation, socket events)
│   │   ├── pages/           # Login, Register, RiderHome, DriverHome
│   │   ├── services/        # Axios API instance
│   │   └── utils/           # Fare calculation
│   └── ...
├── server/                  # Express backend
│   ├── config/               # Database connection
│   ├── controllers/          # Auth and ride business logic
│   ├── middleware/           # JWT auth middleware
│   ├── models/                # Mongoose schemas (User, Ride)
│   ├── routes/                 # API routes
│   ├── socket/                 # Socket.io event handling
│   └── index.js
└── README.md
```

---

## Roadmap

Ideas for future iterations:
- Nearby-driver matching using MongoDB geospatial queries, instead of manual ride broadcast
- JWT blacklisting on logout for stronger session invalidation
- Ride history for both riders and drivers
- In-app rating system after trip completion

---

## Author

**Smritirekha Kar**
