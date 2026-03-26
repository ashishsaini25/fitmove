# FitMove 🏃‍♂️

> Your Hinglish AI fitness dost — track steps, log Indian food, and get personalised coaching in the language you actually think in.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Flutter](https://img.shields.io/badge/Flutter-3.x-blue)](https://flutter.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20-green)](https://nodejs.org)

---

## What is FitMove?

FitMove is an open-source fitness companion built specifically for Indian users. Unlike MyFitnessPal or HealthifyMe, FitMove:

- 🗣️ **Speaks Hinglish** — "Ashish, 500 steps aur chaal, tune chai ke saath biscuit bhi khaaya hai!"
- 🍛 **Knows Indian food** — dal makhani, idli sambar, rajma chawal — all in the database
- 🏃 **Tracks everything** — steps, GPS runs, gym sessions, cycling
- 🤖 **AI nudges** — real-time personalised alerts based on YOUR food vs activity balance
- 💰 **Free forever** — open source, self-hostable

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile | Flutter (iOS + Android) |
| Backend | Node.js + Fastify + TypeScript |
| Database | Cloud SQL (PostgreSQL) on GCP |
| AI | Gemini 2.5 Flash |
| Auth | Firebase (Phone OTP) |
| Deploy | Google Cloud Run |

---

## Project Structure

```
fitmove-mvp/
├── mobile/          # Flutter app (iOS + Android)
│   ├── lib/
│   │   ├── features/
│   │   │   ├── dashboard/   # Home screen + AI nudges
│   │   │   ├── tracking/    # GPS + step tracking
│   │   │   ├── food/        # Indian food logging
│   │   │   ├── coach/       # Hinglish AI coach chat
│   │   │   └── auth/        # Phone OTP login
│   │   ├── services/        # API + auth services
│   │   ├── models/          # Data models
│   │   └── shared/          # Theme, router, widgets
│   └── pubspec.yaml
│
├── backend/         # Node.js REST API
│   ├── src/
│   │   ├── routes/          # profile, workouts, coach, food
│   │   ├── middleware/       # Firebase JWT auth
│   │   ├── services/        # Firestore, Gemini
│   │   └── types/           # Shared TypeScript types
│   ├── Dockerfile
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in GCP project ID + Gemini key
npm run dev            # runs on :8080
```

### Mobile

```bash
cd mobile
flutter pub get
flutter run            # picks up connected device automatically
```

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/health` | Health check |
| GET | `/api/v1/profile` | Get user profile |
| PUT | `/api/v1/profile` | Update profile |
| GET | `/api/v1/workouts` | List workouts |
| POST | `/api/v1/workouts` | Log a workout |
| GET | `/api/v1/workouts/stats/summary` | Aggregated stats |
| POST | `/api/v1/coach/chat` | AI coach (Gemini) |
| GET | `/api/v1/food/search` | Search Indian food DB |
| POST | `/api/v1/food/log` | Log a meal |

---

## Roadmap

- [x] GPS activity tracking
- [x] AI coach chat (Gemini 2.5 Flash)
- [ ] Step counter (background, all-day)
- [ ] Indian food database (5,000+ items)
- [ ] Calorie balance + AI nudges
- [ ] Food photo recognition
- [ ] Social challenges
- [ ] Apple Watch / Wear OS

---

## Contributing

PRs welcome! Please open an issue first to discuss what you'd like to change.

---

## License

MIT © [Ashish Kumar Saini](https://github.com/ashishkumarsaini)
