# GreenGrid: A EV and CNG Charging Station Management System.

GreenGrid is a real-time EV and CNG charging station management platform that connects users to a network of charging stations.

## Features

- **User Authentication**: Secure registration and login system
- **Station Locator**: Find nearby EV and CNG charging stations
- **Real-time Availability**: Check station availability in real-time
- **Booking System**: Reserve charging slots in advance
- **Payment Integration**: Secure payment processing
- **User Dashboard**: Track bookings, payments, and usage history
- **Admin Panel**: Station management and monitoring tools
- **Real-time Updates**: Live notifications about booking status and station availability

## Technology Stack

### Frontend
- React.js
- Material-UI
- Socket.io Client
- date-fns
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Socket.io
- JWT Authentication

### DevOps
- Git
- MongoDB Atlas

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- MongoDB
- Git and Github

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/greengrid.git
cd greengrid
```

2. Install server dependencies
```bash
cd server
npm install
```

3. Install client dependencies
```bash
cd ../client
npm install
```

4. Set up environment variables
Create a `.env` file in the server directory with the following variables:
```
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
JWT_COOKIE_EXPIRE=30
```

5. Run the application
```bash
# Start server (from the server directory)
npm run dev

# Start client (from the client directory)
npm start
```

The server will run on http://localhost:5000 and the client on http://localhost:3000

## Quick Start

For Windows users, several batch files are included for easy setup and running:
- `quick-start.bat`: Sets up and starts the application
- `start-greengrid.bat`: Starts the MongoDB, server, and client
- `implement-realtime.bat`: Adds real-time functionality to the project
- `restart-greengrid.bat`: Restarts all components after changes

## Real-time Functionality

GreenGrid uses Socket.io to implement real-time features:
- Real-time station availability updates
- Instant booking confirmations
- Live notifications for users and administrators

## Deployment

Instructions for deploying GreenGrid can be found in the `deployment-guide.md` file.

## Project Structure

```
GreenGrid/
├── client/                 # React frontend
│   ├── public/             # Public assets
│   └── src/                # React source files
│       ├── components/     # React components
│       ├── contexts/       # Context API providers
│       ├── hooks/          # Custom React hooks
│       ├── pages/          # Page components
│       └── utils/          # Utility functions
│
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   └── utils/              # Utility functions
│
└── scripts/                # Setup and utility scripts
```

## Contributing

Contributions are welcome!

## License

This project is licensed under the MIT License.

## Acknowledgements

- [Socket.io](https://socket.io/)
- [MongoDB](https://www.mongodb.com/)
- [Express.js](https://expressjs.com/)
- [React.js](https://reactjs.org/)
- [Node.js](https://nodejs.org/) 
