# BloodConnect

BloodConnect is a beginner-friendly full-stack project organized to follow the same overall structure as the supplied PulseWorks internship project.

## Folder structure
- `frontend/src/main.jsx` contains all React Router route declarations.
- `frontend/src/App.jsx` is the home dashboard component. It does not contain routing.
- `frontend/src/components/` contains the application modules and reusable components.
- `frontend/src/layout/` contains the protected application layout and public layout.
- `frontend/src/pages/` contains Login and Register.
- `backend/src/models/` contains Mongoose models.
- `backend/src/routes/` contains Express routes.

## 1. Backend setup
Open a terminal in `backend`:

```bash
npm install
```

Create `backend/.env` using `.env.example` as a guide:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/bloodconnect
JWT_SECRET=bloodconnect-secret-change-this
```

Start MongoDB locally, or use a MongoDB Atlas connection string in `MONGO_URI`.

Run:

```bash
npm run dev
```

API: `http://localhost:3000`

## 2. Frontend setup
Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## Do I need to create the database manually?
No. MongoDB creates the `bloodconnect` database and collections automatically when the first user, donor, or blood request is saved. For local MongoDB, the MongoDB service must be running. For Atlas, configure the connection string and network access.

## Login flow
1. Create an account from `/register`.
2. Login from `/login`.
3. The backend checks the password and returns a JWT token.
4. The frontend stores the token as `Token`.
5. `ProtectedRoute` checks the token before opening the application modules.
6. Logout removes the token and user information.

## API routes

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Donors
- `GET /api/donors`
- `POST /api/donors`
- `GET /api/donors/search?bloodGroup=O%2B&city=Pollachi`

### Blood requests
- `GET /api/requests`
- `POST /api/requests`
- `GET /api/requests/:trackingId`
- `PUT /api/requests/:id` - update request status/details

This is a student project starter. Add server-side authorization and privacy controls before handling real donor data or deploying publicly.
