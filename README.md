md
# Tour Company — Fullstack Example


React + Vite frontend; Node + Express backend; MySQL database.


## Setup


### 1) Database
- Create a MySQL database and run `backend/sql/schema.sql` to create tables.
- Example:
```sql
-- run in mysql client
SOURCE backend/sql/schema.sql;
```


### 2) Backend
```
cd backend
cp .env.example .env
# edit .env to set DB password and other values
npm install
npm run dev
```
The backend will run on port 5000 (default).


### 3) Frontend
```
cd frontend
npm install
npm run dev
```
Open http://localhost:3000


## Notes
- API base is http://localhost:5000/api by default. If you host backend elsewhere, set VITE_API_BASE env var in frontend.
- This is a starter app; add validation, authentication, and production-grade error handling before deploying.
