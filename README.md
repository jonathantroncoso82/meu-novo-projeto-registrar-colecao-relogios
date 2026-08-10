# Watch Collection Management System

A full-stack application for managing a personal watch collection.

## Features

- User authentication (register/login)
- Add, edit, and delete watches from your collection
- Track watch details: brand, model, movement, case material, dial color, etc.
- Monitor purchase price and current value
- View collection statistics
- Responsive design for desktop and mobile

## Tech Stack

### Backend
- Node.js 18+
- Express.js
- PostgreSQL 15
- JWT authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- CSS3 with responsive design

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed

### Running the Application

1. Clone the repository
2. Copy `.env.example` to `.env` and adjust variables if needed
3. Run the application:

```bash
docker compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database: localhost:5432

### Default Credentials (Development)
- Database User: `watchuser`
- Database Password: `watchpass123`
- Database Name: `watchcollection`

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   ├── database/
│   │   │   └── init.sql
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── requestLogger.js
│   │   └── routes/
│   │       ├── users.js
│   │       └── watches.js
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── index.js
│   │   ├── App.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   └── components/
│   │       ├── Navigation.js
│   │       ├── WatchList.js
│   │       └── WatchForm.js
│   ├── package.json
│   ├── Dockerfile
│   └── public/
│       └── index.html
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Watches (Requires Authentication)
- `GET /api/watches` - Get all watches for authenticated user
- `GET /api/watches/:id` - Get single watch
- `POST /api/watches` - Create new watch
- `PUT /api/watches/:id` - Update watch
- `DELETE /api/watches/:id` - Delete watch

## Development

### Backend Development
```bash
cd backend
npm install
npm run dev
```

### Frontend Development
```bash
cd frontend
npm install
npm start
```

## Environment Variables

See `.env.example` for all available configuration options.

## License

MIT
