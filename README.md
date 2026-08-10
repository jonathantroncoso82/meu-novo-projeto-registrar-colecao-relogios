# Watch Collection Manager

A personal watch collection management system built with Node.js, Express, React, and MySQL. Track and manage your personal watch collection with detailed information about each timepiece.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Watch Inventory Management**: Add, edit, view, and delete watches from your collection
- **Advanced Filtering**: Search watches by brand, model, and year
- **Pagination**: Browse your collection with paginated results
- **Detailed Watch Information**: Track brand, model, year, reference, movement, case material, dial color, acquisition date, purchase price, and notes
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Docker Support**: Easy deployment with Docker and Docker Compose

## Tech Stack

### Backend
- **Node.js 18+** with Express.js
- **MySQL 8.0** for data persistence
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React 18** with React Router
- **CSS3** for styling
- **Fetch API** for HTTP requests

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   ├── db.js
│   │   │   └── init.sql
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── requestLogger.js
│   │   ├── routes/
│   │   │   ├── users.js
│   │   │   └── watches.js
│   │   └── index.js
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.js
│   │   │   ├── WatchForm.js
│   │   │   ├── WatchList.js
│   │   │   └── WatchDetail.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── App.js
│   │   └── index.js
│   ├── Dockerfile
│   ├── package.json
│   └── public/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Or: Node.js 18+, npm, and MySQL 8.0

### Quick Start with Docker

1. Clone the repository:
```bash
git clone <repository-url>
cd watch-collection-manager
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Start the application:
```bash
docker compose up
```

4. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: localhost:3306

### Manual Setup

1. **Backend Setup**:
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your database credentials
npm run dev
```

2. **Frontend Setup**:
```bash
cd frontend
npm install
npm start
```

3. **Database Setup**:
```bash
mysql -u root -p < backend/src/database/init.sql
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get current user profile (requires auth)

### Watches
- `GET /api/watches` - List all watches with pagination and filters (requires auth)
- `GET /api/watches/:id` - Get watch details (requires auth)
- `POST /api/watches` - Create a new watch (requires auth)
- `PUT /api/watches/:id` - Update a watch (requires auth)
- `DELETE /api/watches/:id` - Delete a watch (requires auth)

## Environment Variables

```
# Database
DB_HOST=db
DB_USER=root
DB_PASSWORD=password
DB_NAME=watches_db

# JWT
JWT_SECRET=your_jwt_secret_key_here

# Server
PORT=5000
NODE_ENV=development
```

## Development

### Running Tests
```bash
cd backend
npm test
```

### Building for Production
```bash
docker compose -f docker-compose.yml build
```

## License

MIT
