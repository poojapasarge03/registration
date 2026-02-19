# 🔐 Full-Stack Registration & Authentication System

A production-ready MERN stack authentication system with JWT-based authentication, modern UI, and MongoDB Atlas integration.

## 🚀 Features

- ✅ User Registration with validation
- ✅ JWT-based Authentication
- ✅ Protected Routes
- ✅ Password Hashing (bcrypt)
- ✅ Email & SI.no uniqueness validation
- ✅ Role-based access (Student/Admin)
- ✅ Modern, responsive UI
- ✅ Profile dashboard
- ✅ Logout functionality
- ✅ Error handling & loading states

## 📁 Project Structure

```
registration/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Register.js
│   │   │   ├── Login.js
│   │   │   └── Profile.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## 🛠️ Tech Stack

**Frontend:**
- React.js (Hooks & Functional Components)
- React Router DOM
- Axios
- CSS3 (Modern gradient design)

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs
- express-validator

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)
- Git

### 1️⃣ MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or login
3. Create a new cluster (Free M0 tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<username>`, `<password>`, and database name

Example:
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/registration?retryWrites=true&w=majority
```

7. Go to "Network Access" → Add IP Address → Allow access from anywhere (0.0.0.0/0)
8. Go to "Database Access" → Add Database User → Create username & password

### 2️⃣ Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env file with your MongoDB URI and JWT secret
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_secret_key_here
# PORT=5000

# Start the server
npm start

# For development with auto-restart
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3️⃣ Frontend Setup

```bash
# Open new terminal and navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start React app
npm start
```

Frontend will run on: `http://localhost:3000`

## 🔑 API Endpoints

### Public Routes

**POST** `/api/register`
```json
{
  "fullName": "John Doe",
  "siNo": 12345,
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "phone": "1234567890",
  "role": "Student",
  "profileImage": "https://example.com/image.jpg"
}
```

**POST** `/api/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Protected Routes

**GET** `/api/profile`
- Headers: `Authorization: Bearer <token>`

## 🎨 UI Features

- Gradient background (Purple to Blue)
- Centered card layout
- Smooth animations
- Form validation with error messages
- Loading spinners
- Success notifications
- Responsive design (mobile-friendly)
- Professional typography

## 🔒 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication (7-day expiry)
- Protected API routes
- Input validation (frontend & backend)
- Email format validation
- Password strength requirements (min 6 chars)
- Unique email & SI.no constraints
- CORS enabled

## 🧪 Testing the Application

1. **Register a new user:**
   - Go to `http://localhost:3000/register`
   - Fill in all required fields
   - Click "Register"

2. **Login:**
   - Go to `http://localhost:3000/login`
   - Enter email and password
   - Click "Login"

3. **View Profile:**
   - After login, you'll be redirected to profile
   - View your user information
   - Click "Logout" to sign out

## 📤 Deployment

### Backend Deployment (Render)

1. Create account on [Render](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Environment Variables:** Add MONGO_URI, JWT_SECRET, PORT
5. Click "Create Web Service"

### Frontend Deployment (Vercel)

1. Create account on [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Create React App
   - **Environment Variables:** Add `REACT_APP_API_URL=your_backend_url`
5. Update API URLs in frontend code to use backend URL
6. Click "Deploy"

### Important: Update CORS

After deploying backend, update CORS in `server.js`:

```javascript
app.use(cors({
  origin: 'https://your-frontend-url.vercel.app'
}));
```

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Check if IP address is whitelisted in MongoDB Atlas
- Verify connection string is correct
- Ensure username/password are correct

**CORS Error:**
- Make sure backend CORS is enabled
- Check if frontend is using correct backend URL

**Token Error:**
- Clear localStorage and login again
- Check if JWT_SECRET is set in backend

**Port Already in Use:**
- Change PORT in .env file
- Kill process using the port: `npx kill-port 5000`

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_super_secret_key_change_in_production
PORT=5000
```

### Frontend (optional)
```
REACT_APP_API_URL=http://localhost:5000
```

## 🎯 Future Enhancements

- Email verification
- Password reset functionality
- OAuth integration (Google, GitHub)
- Two-factor authentication
- User profile editing
- Admin dashboard
- Activity logs
- Rate limiting
- Refresh tokens

## 📄 License

MIT License - Feel free to use this project for learning or portfolio purposes.

## 👨‍💻 Author

Created as a portfolio-level MERN authentication system.

---

**⭐ If you found this helpful, please star the repository!**
