# User Management Dashboard

A full-stack web application for managing user data with a clean, responsive interface. Built with React.js frontend and Node.js/Express backend, connected to MongoDB database.

## 📺 Demo

![User Management Dashboard Demo](Overview/UserManagement.gif)

*Live demonstration of the User Management Dashboard showcasing all key features*

## 🚀 Features

### Frontend (React.js)
- **Dashboard**: View all users with statistics and search functionality
- **User Management**: Create, read, update, and delete users
- **Form Validation**: Client-side validation for all user inputs
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Search & Filter**: Search users by name, email, company, or city
- **Pagination**: Navigate through large datasets efficiently
- **Real-time Feedback**: Toast notifications for user actions

### Backend (Node.js/Express)
- **RESTful API**: Complete CRUD operations for user management
- **Data Validation**: Server-side validation using Joi
- **Error Handling**: Comprehensive error handling and meaningful responses
- **Database Integration**: MongoDB with Mongoose ODM
- **CORS Support**: Cross-origin resource sharing enabled
- **Environment Configuration**: Configurable via environment variables

## 🛠 Tech Stack

### Frontend
- **React.js** (18.2.0) - UI library with functional components and hooks
- **React Router** (6.16.0) - Client-side routing
- **Axios** (1.5.1) - HTTP client for API requests
- **React Icons** (4.11.0) - Icon components
- **React Toastify** (9.1.3) - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** (4.18.2) - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** (7.6.3) - MongoDB object modeling
- **Joi** (17.11.0) - Data validation
- **CORS** (2.8.5) - Cross-origin resource sharing
- **dotenv** (16.3.1) - Environment variable management

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/CodewithShaaz/UserManagement_System.git
cd "User_Management System"
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/user_management
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/user_management

# Seed the database with sample data (optional)
node seedDatabase.js

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend application will start on `http://localhost:3000`

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required, 2-50 characters),
  email: String (required, unique, valid email format),
  phone: String (required, valid phone number),
  company: String (required, max 100 characters),
  address: {
    street: String (required, max 200 characters),
    city: String (required, max 50 characters),
    zipcode: String (required, format: 12345 or 12345-6789),
    geo: {
      lat: Number (required, -90 to 90),
      lng: Number (required, -180 to 180)
    }
  },
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## 🌐 API Endpoints

### Users
- `GET /api/users` - Get all users (with pagination, search, sorting)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user by ID
- `DELETE /api/users/:id` - Delete user by ID
- `GET /api/users/stats` - Get user statistics

### Health Check
- `GET /api/health` - API health check

### Query Parameters (GET /api/users)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for name, email, company, or city
- `sortBy` - Field to sort by (default: createdAt)
- `sortOrder` - Sort order: asc or desc (default: desc)

## 📱 Application Screenshots

### Dashboard
- User statistics cards showing total users, companies, and cities
- Search and filter functionality
- Responsive user table with action buttons
- Pagination for large datasets

### User Details
- Complete user profile view
- Contact and address information
- Account creation and update timestamps
- Edit and delete actions

### User Forms
- Create new user form with validation
- Edit existing user form with pre-populated data
- Real-time client-side validation
- Server-side validation feedback

## 🔍 Form Validation

### Client-side Validation
- Required field validation
- Email format validation
- Phone number format validation
- Zipcode format validation (US format)
- Coordinate range validation (lat: -90 to 90, lng: -180 to 180)

### Server-side Validation
- Joi schema validation for all endpoints
- Duplicate email prevention
- Data type and format validation
- Custom error messages

## 🎨 UI/UX Features

- **Responsive Design**: Adapts to different screen sizes
- **Clean Interface**: Modern, minimalist design
- **Loading States**: Optimized visual feedback during API calls (no flickering)
- **Error Handling**: User-friendly error messages
- **Toast Notifications**: Success and error notifications
- **Interactive Elements**: Hover effects and smooth transitions
- **Accessibility**: Keyboard navigation and screen reader support
- **Stable UI**: Fixed all loading state race conditions for smooth user experience

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or ensure MongoDB is available on your server
2. Update environment variables for production
3. Deploy to services like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to services like Netlify, Vercel, or AWS S3
3. Update API base URL in production

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📚 Project Structure

```
User_Management_System/
├── .gitignore                    # Git ignore rules
├── README.md                     # Project documentation
├── backend/                      # Backend API
│   ├── controllers/
│   │   └── userController.js     # User business logic
│   ├── middleware/
│   │   └── validation.js         # Request validation middleware
│   ├── models/
│   │   └── User.js              # User data model
│   ├── routes/
│   │   └── users.js             # User API routes
│   ├── .env.example             # Environment variables template
│   ├── package.json             # Backend dependencies
│   ├── package-lock.json        # Dependency lock file
│   ├── seedDatabase.js          # Database seeding script
│   └── server.js                # Express server entry point
└── frontend/                     # Frontend React app
    ├── public/
    │   ├── index.html           # HTML template
    │   └── manifest.json        # PWA manifest
    ├── src/
    │   ├── components/
    │   │   ├── common/          # Reusable components
    │   │   │   ├── ErrorMessage.js
    │   │   │   ├── Loading.js
    │   │   │   ├── Modal.js
    │   │   │   └── Pagination.js
    │   │   ├── layout/          # Layout components
    │   │   │   └── Navbar.js
    │   │   └── users/           # User-specific components
    │   │       ├── SearchAndFilter.js
    │   │       ├── UserForm.js
    │   │       └── UserTable.js
    │   ├── context/
    │   │   └── UserContext.js   # Global state management
    │   ├── pages/               # Page components
    │   │   ├── CreateUser.js
    │   │   ├── Dashboard.js
    │   │   ├── EditUser.js
    │   │   ├── NotFound.js
    │   │   └── UserDetails.js
    │   ├── services/            # API service layer
    │   │   ├── api.js          # Axios configuration
    │   │   └── userService.js  # User API calls
    │   ├── App.js              # Main app component
    │   ├── index.css           # Global styles
    │   └── index.js            # React entry point
    ├── package.json            # Frontend dependencies
    └── package-lock.json       # Dependency lock file
```

**Note**: After running `npm run build` in the frontend, a `build/` folder will be created containing the production-ready files.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Known Issues

- None currently reported (all UI flickering issues have been resolved)

## 📞 Support

If you encounter any issues or have questions, please:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- User authentication and authorization
- Export users to CSV/Excel
- Bulk user operations
- Advanced filtering options
- User avatar upload
- Email notifications
- Integration with external APIs (Google Maps for address validation)
- Dark mode theme
- Multi-language support
- Real-time updates with WebSocket
- Performance monitoring and analytics

---

**Happy Coding with Shaaz! 🎉**
