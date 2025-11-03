Setup and run backend

1. Copy `.env.example` to `.env` and fill in `MONGODB_URL` (no surrounding quotes).

2. Install dependencies:

```powershell
cd backend
npm install
```

3. Start server:

```powershell
# production
npm run start

# development (requires nodemon)
npm run dev
```

4. Health check:

Open http://localhost:4000/api/health (or the PORT you set) — should return {"status":"OK"}.

Notes:
- The app will attempt to read `MONGODB_URL` or `MONGO_URI` env vars. If not present it will fallback to `mongodb://localhost:27017/hackathon`.
- If your `.env` value contains quotes (e.g. `MONGODB_URL='mongodb+srv://...'`) remove the surrounding quotes.
