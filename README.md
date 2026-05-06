# Campus Compass

Campus Compass is a smart web-based navigation and campus assistance platform for university students and visitors.

## Tech Stack
**Frontend**: React, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React
**Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT

## Project Features
- **Authentication**: Role-based access (Student & Admin) with JWT.
- **Smart Map**: Interactive campus map visualizing different categories of campus locations.
- **Dashboard**: Quick actions, saved locations, and real-time alerts.
- **Admin Panel**: Add/remove locations, broadcast alerts.
- **Responsive UI**: Modern glassmorphism UI styled with Tailwind.

## Setup Instructions

### 1. Database Setup
Make sure MongoDB is running on your machine on port 27017, or update the `MONGO_URI` in the backend `.env` file to your MongoDB Atlas connection string.

### 2. Backend Setup
```bash
cd backend
npm install
# Create a .env file based on the config below
npm run dev
```

**Backend .env variables**:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/campus_compass
JWT_SECRET=your_jwt_secret_key
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Database Seeding (Optional)
To quickly test the application, you can seed the database with sample data:
```bash
cd backend
node seed.js
```
*Note: The seed script will clear existing data and insert 1 Admin (admin@university.edu / admin123), 1 Student (john@university.edu / student123), and 4 sample locations.*

## API Endpoints
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Authenticate user & get token
- `GET /api/locations` - Get all campus locations
- `POST /api/locations` - Create a location (Admin only)
- `DELETE /api/locations/:id` - Delete a location (Admin only)
- `GET /api/favorites` - Get user favorites
- `POST /api/favorites` - Add to favorites
- `GET /api/alerts` - Get active alerts
- `POST /api/alerts` - Create alert (Admin only)
