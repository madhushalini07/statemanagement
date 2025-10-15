# React Counter App & Student Form with MongoDB

This project includes:
1. A React Counter App with increment/decrement buttons (counter cannot go below zero)
2. A Student Form that adds new student records to MongoDB Atlas

## Setup Instructions

### 1. MongoDB Atlas Setup
1. Create a free MongoDB Atlas account at https://cloud.mongodb.com/
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string

### 2. Environment Configuration
Create a `.env` file in the root directory with your MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/students?retryWrites=true&w=majority
PORT=3001
```

### 3. Install Dependencies

**Server dependencies:**
```bash
npm install
```

**Client dependencies:**
```bash
cd client
npm install
```

### 4. Run the Application

**Start the server (from root directory):**
```bash
npm start
```

**Start the client (in a new terminal, from client directory):**
```bash
cd client
npm run dev
```

The client will be available at http://localhost:5173
The server API will be available at http://localhost:3001

## Features

### Counter App
- Uses React useState hook
- Increment and decrement buttons
- Counter cannot go below zero
- Dynamic display of counter value

### Student Form
- Form fields: Name, Email, Course
- Validates required fields
- Posts data to MongoDB Atlas via Express API
- Shows success/error messages
- Email uniqueness validation

## API Endpoints

- `GET /` - Server status
- `POST /api/students` - Add new student
- `GET /api/students` - Get all students

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── CounterApp.jsx
│   │   │   └── StudentForm.jsx
│   │   └── App.jsx
├── server.js              # Express backend
├── package.json           # Server dependencies
└── config.example.js      # MongoDB config template
```
# statemanagement
