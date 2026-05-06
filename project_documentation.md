# Campus Compass - Technical Documentation

## 1. System Architecture
Campus Compass follows a standard 3-tier Client-Server architecture:
- **Presentation Layer (Frontend)**: Developed using React.js and Vite. It communicates with the backend via Axios HTTP requests. State is managed using React Context API.
- **Application Layer (Backend)**: Developed using Node.js and Express.js. It exposes RESTful APIs to handle business logic, authentication, and routing.
- **Data Layer (Database)**: MongoDB Atlas is used for data persistence. Mongoose ODM is used to enforce schemas and perform database operations.

## 2. Component Hierarchy (Frontend)
```text
App
 ├── AuthProvider (Context)
 ├── Navbar
 └── Routes
      ├── Home
      ├── Login
      ├── Signup
      ├── Dashboard
      │    ├── Quick Actions
      │    ├── Saved Locations List
      │    └── Alerts Sidebar
      ├── AdminPanel
      │    ├── Location Management Form & List
      │    └── Alert Broadcasting Form & List
      └── MapPage
           ├── Search & Filter Bar
           ├── Interactive Map Area (Visual Display)
           └── Location Details Sidebar (Navigation & Info)
```

## 3. Database Schema (MongoDB / Mongoose)

### User Model
- `name` (String, Required)
- `email` (String, Required, Unique)
- `password` (String, Required, Hashed)
- `role` (String, Enum: ['Student', 'Admin'], Default: 'Student')
- `favorites` (Array of ObjectId ref: 'Location')
- `profileImage` (String)

### Location Model
- `name` (String, Required)
- `description` (String, Required)
- `category` (String, Enum: ['Academic Block', 'Hostel', 'Library', 'Cafeteria', ...])
- `image` (String)
- `coordinates` (Object: { lat: Number, lng: Number })
- `status` (String, Enum: ["Open", "Closed", "Under Maintenance"])
- `openingHours` (String)
- `contactInfo` (String)

### Alert Model
- `title` (String, Required)
- `message` (String, Required)
- `type` (String, Enum: ['Emergency', 'Event', 'Maintenance', 'General'])
- `active` (Boolean, Default: true)

## 4. API Documentation (RESTful Endpoints)

### Auth APIs
- **POST /api/auth/signup**: Register a new user. Expects `name, email, password`. Returns JWT token.
- **POST /api/auth/login**: Authenticate user. Expects `email, password`. Returns JWT token & user info.
- **GET /api/auth/profile**: Get current logged-in user profile. (Requires Auth)

### Location APIs
- **GET /api/locations**: Fetch all campus locations. Supports query params `?search=` and `?category=`.
- **GET /api/locations/:id**: Fetch a specific location by ID.
- **POST /api/locations**: Create a new location. Expects location details. (Requires Admin Auth)
- **PUT /api/locations/:id**: Update an existing location. (Requires Admin Auth)
- **DELETE /api/locations/:id**: Delete a location. (Requires Admin Auth)

### Favorite APIs
- **GET /api/favorites**: Get list of saved favorite locations for the logged-in user. (Requires Auth)
- **POST /api/favorites**: Add a location ID to user's favorites. (Requires Auth)
- **DELETE /api/favorites/:locationId**: Remove a location from favorites. (Requires Auth)

### Alert APIs
- **GET /api/alerts**: Fetch all active campus alerts.
- **POST /api/alerts**: Broadcast a new alert. Expects `title, message, type`. (Requires Admin Auth)
- **DELETE /api/alerts/:id**: Delete an alert. (Requires Admin Auth)

## 5. Assumptions & Constraints
- JWT tokens are stored in `localStorage` for simplicity in this prototype.
- Map coordinates use a simulated 0-100 percentage-based grid for UI rendering rather than real-world GPS mapping (Google Maps API), to keep the project completely free and self-contained.
