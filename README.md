n would consist of:# 🎉 DelightEvents & Décor - Event Booking System

A modern, full-stack event booking platform built with React.js and Node.js, designed for event management companies to handle client bookings efficiently.

![DelightEvents](https://img.shields.io/badge/DelightEvents-Event%20Booking%20System-blue)
![React](https://img.shields.io/badge/React-18.0+-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18.0+-339933?logo=node.js)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1?logo=mysql)

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Database Setup](#-database-setup)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication System
- **User Registration** - Simple signup process
- **User Login** - Secure authentication with JWT tokens
- **No Email Verification** - Immediate access after registration
- **Protected Routes** - Secure access to user-specific pages
- **Admin Authentication** - Special admin privileges

### 📅 Booking Management
- **Event Types** - Wedding, Corporate, Birthday, Anniversary, Baby Shower, Festival, Other
- **Complete Booking Form** - Date, guests, address, phone number, description
- **Image Upload** - Optional event images
- **Booking History** - View all past and upcoming bookings
- **Real-time Updates** - Instant booking confirmation

### 👨‍💼 Admin Dashboard
- **Comprehensive Statistics** - Total bookings, users, admins, recent activity
- **Event Type Analytics** - Visual distribution of event types
- **Advanced Search & Filter** - Search by type, phone, address
- **Sorting Options** - Sort by date, guests, event type
- **User Management** - Promote users to admin, view all users
- **Booking Management** - View, delete bookings with detailed information

### 🎨 User Interface
- **Modern Design** - Beautiful gradient backgrounds and glassmorphism effects
- **Responsive Layout** - Works perfectly on desktop, tablet, and mobile
- **Loading States** - Smooth loading animations and feedback
- **Error Handling** - Clear error messages and validation
- **Interactive Elements** - Hover effects, transitions, and animations

### 📱 User Features
- **Profile Management** - Update name and profile picture
- **Booking Dashboard** - Personal booking history and management
- **Event Details** - Complete event information display
- **Contact Information** - Address and phone number management

## 📸 Screenshots

### Home Page
- Beautiful hero section with event types showcase
- Floating "Book Now" button
- Event type cards with images and descriptions

### Booking System
- Comprehensive booking form with validation
- Event type selection dropdown
- Address and phone number fields
- Image upload functionality

### Admin Dashboard
- Statistics cards with real-time data
- Event type distribution charts
- Advanced search and filtering
- User and booking management tables

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - Modern UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Heroicons** - Beautiful SVG icons
- **Context API** - State management

### Backend
- **Node.js** - Server-side JavaScript runtime
- **Express.js** - Web application framework
- **MySQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **multer** - File upload handling

### Database
- **MySQL 8.0+** - Primary database
- **Connection Pooling** - Efficient database connections

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd DelightEvents
```

### Step 2: Install Dependencies

#### Backend Dependencies
```bash
cd server
npm install
```

#### Frontend Dependencies
```bash
cd ../client
npm install
```

### Step 3: Environment Setup

#### Backend Environment
Create a `.env` file in the `server` directory:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=delight_events
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here

# Server Configuration
PORT=5000
```

#### Frontend Environment
The frontend is configured to connect to `http://localhost:5000` by default.

## 🗄️ Database Setup

### Step 1: Create Database
```sql
CREATE DATABASE delight_events;
USE delight_events;
```

### Step 2: Run Database Migration
```bash
cd server
node add-booking-fields.js
```

This will create the necessary tables and add the required columns.

### Step 3: Database Schema

#### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  isAdmin TINYINT(1) DEFAULT 0,
  avatar VARCHAR(255),
  isVerified TINYINT(1) DEFAULT 1,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Bookings Table
```sql
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  type VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  guests INT NOT NULL,
  address TEXT NOT NULL,
  phone VARCHAR(15) NOT NULL,
  image VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🎯 Usage

### Starting the Application

#### Start Backend Server
```bash
cd server
npm start
```
Server will run on `http://localhost:5000`

#### Start Frontend Development Server
```bash
cd client
npm run dev
```
Frontend will run on `http://localhost:5173`

### User Registration & Login
1. Visit the registration page
2. Fill in name, email, and password
3. Register successfully (no email verification required)
4. Login with your credentials
5. Access the booking system

### Creating Bookings
1. Navigate to the "Bookings" page
2. Fill in the booking form:
   - Select event type
   - Choose event date
   - Enter number of guests
   - Provide event address
   - Enter 10-digit phone number
   - Upload optional event image
3. Submit the booking
4. View your booking in the list

### Admin Features
1. Login as an admin user
2. Access the "Admin" dashboard
3. View comprehensive statistics
4. Manage all user bookings
5. Promote users to admin
6. Delete bookings as needed

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/health` - API health check

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Booking Management
- `POST /api/booking` - Create new booking
- `GET /api/booking/my` - Get user's bookings
- `GET /api/booking/all` - Get all bookings (admin only)
- `DELETE /api/booking/:id` - Delete booking (admin only)

### Admin Management
- `GET /api/admin/users` - Get all users
- `POST /api/admin/make-admin/:id` - Promote user to admin

## 📁 Project Structure

```
DelightEvents/
├── client/                 # Frontend React application
│   ├── public/            # Static files
│   │   └── images/        # Event type images
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── AuthContext.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── PublicRoute.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Admin.jsx
│   │   │   ├── Bookings.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # App entry point
│   ├── package.json
│   └── vite.config.js
├── server/                # Backend Node.js application
│   ├── middleware/        # Express middleware
│   │   └── auth.js        # Authentication middleware
│   ├── models/           # Database models
│   │   ├── booking.js
│   │   ├── user.js
│   │   └── init.sql
│   ├── routes/           # API routes
│   │   ├── admin.js
│   │   ├── auth.js
│   │   ├── booking.js
│   │   └── user.js
│   ├── uploads/          # File uploads directory
│   ├── db.js            # Database connection
│   ├── index.js         # Server entry point
│   └── package.json
└── README.md
```

## 🔧 Key Features Explained

### Authentication System
- **JWT-based authentication** for secure user sessions
- **Password hashing** with bcrypt for security
- **Protected routes** to ensure proper access control
- **No email verification** for immediate access

### Booking System
- **Comprehensive form** with all necessary event details
- **Image upload** support for event photos
- **Validation** for phone numbers (10 digits) and required fields
- **Real-time updates** after booking creation

### Admin Dashboard
- **Advanced analytics** with event type distribution
- **Search and filtering** capabilities
- **User management** with role promotion
- **Booking management** with detailed views

### Responsive Design
- **Mobile-first approach** with Tailwind CSS
- **Glassmorphism effects** for modern UI
- **Smooth animations** and transitions
- **Accessible design** with proper contrast and focus states

## 🚀 Deployment

### Backend Deployment
1. Set up a production MySQL database
2. Configure environment variables
3. Install dependencies: `npm install --production`
4. Start the server: `npm start`

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure the API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**DelightEvents & Décor**
- Event booking and management system
- Built with modern web technologies
- Designed for event management companies

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common issues

---

**DelightEvents & Décor** - Making event booking simple and efficient! 🎉 #   E v e n t - m a n a g e m e n t  
 