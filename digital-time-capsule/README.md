# DigitalTimeCapsule_Personal

A production-ready full-stack web application to lock personal memories/messages and unlock them in the future.

## Full Folder Structure

```text
digital-time-capsule/
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── api/axios.js
│       ├── components/
│       │   ├── Layout.jsx
│       │   └── ProtectedRoute.jsx
│       ├── context/AuthContext.jsx
│       ├── pages/
│       │   ├── CapsuleDetailPage.jsx
│       │   ├── CreateCapsulePage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── ForgotPasswordPage.jsx
│       │   ├── HomePage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── ResetPasswordPage.jsx
│       │   ├── ScheduledMessagesPage.jsx
│       │   └── SharedCapsulePage.jsx
│       ├── utils/date.js
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── index.js
│       ├── config/
│       │   ├── cloudinary.js
│       │   └── db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── capsuleController.js
│       │   └── scheduledMessageController.js
│       ├── cron/jobs.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorMiddleware.js
│       │   └── uploadMiddleware.js
│       ├── models/
│       │   ├── Capsule.js
│       │   ├── ScheduledMessage.js
│       │   └── User.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── capsuleRoutes.js
│       │   └── scheduledMessageRoutes.js
│       └── utils/
│           ├── email.js
│           ├── generateToken.js
│           └── shareToken.js
└── README.md
```

## Backend Overview

- JWT auth + protected middleware
- Password hashing with bcrypt
- Forgot/reset password flow with email link
- Capsule creation with Cloudinary media upload
- Locked/unlocked access control by unlock date
- Secure share links with expiry
- Recipients list + unlock notifications
- Scheduled future messages via cron and email
- Daily reminders for capsules unlocking in 3 days

## Frontend Overview

- React + Vite + Tailwind CSS
- React Router protected pages
- Axios API layer with token interceptor
- Dashboard cards with countdown + progress bars
- Capsule creation form with media uploads
- Capsule detail lock/unlock behavior
- Share-link viewer page
- Dark mode toggle persisted in localStorage
- Responsive layout

## Setup Instructions

### 1) Clone and enter project

```bash
cd digital-time-capsule
```

### 2) Configure backend

```bash
cd server
cp .env.example .env
# Fill values for MongoDB, JWT, SMTP, and Cloudinary
npm install
npm run dev
```

### 3) Configure frontend

```bash
cd ../client
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`, backend on `http://localhost:5000`.

## REST API Summary

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password/:token`
- `GET /api/auth/me`

### Capsules
- `POST /api/capsules` (multipart + media)
- `GET /api/capsules`
- `GET /api/capsules/:id`
- `POST /api/capsules/:id/share`
- `GET /api/capsules/shared/:token`

### Scheduled Messages
- `POST /api/scheduled-messages`
- `GET /api/scheduled-messages`

## Deployment Steps

### Backend (Render/Railway/Fly.io)
1. Create new Node service pointed to `server/`.
2. Set build command: `npm install`.
3. Set start command: `npm start`.
4. Add environment variables from `.env.example`.
5. Allow MongoDB access from deployed backend IP.

### Frontend (Vercel/Netlify)
1. Create web project pointed to `client/`.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Set `VITE_API_URL` to deployed backend URL + `/api`.

## Security Notes
- Use a strong `JWT_SECRET`.
- Use HTTPS in production.
- Restrict CORS `CLIENT_URL` to your frontend domain.
- Use secure SMTP credentials (or provider API key).
- Rotate Cloudinary keys if leaked.
