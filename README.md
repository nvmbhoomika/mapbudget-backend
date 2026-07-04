# MapBudget Backend

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your real MongoDB Atlas connection string:
   ```
   cp .env.example .env
   ```

3. Seed the database with the three package tiers (run once):
   ```
   npm run seed
   ```

4. Start the server:
   ```
   npm start
   ```

5. Check it's alive by visiting:
   ```
   http://localhost:3000/api/health
   ```
   You should see `{"status":"ok"}`.

6. Check the seeded packages:
   ```
   http://localhost:3000/api/packages
   ```

## API Routes

- `GET /api/health` — server status check
- `GET /api/packages` — list all package tiers and pricing
- `POST /api/trips` — save a new trip (expects JSON: city, people, days, activity, package, groupCost, perPerson)
- `GET /api/trips/:id` — fetch a saved trip by its id
