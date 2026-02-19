# 🚀 Quick Start Guide

## Step 1: MongoDB Atlas Setup (5 minutes)

1. Visit: https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new cluster (M0 Free tier)
4. Wait for cluster to be created (2-3 minutes)
5. Click "Connect" button
6. Add connection IP: Click "Add Your Current IP Address" or "Allow Access from Anywhere"
7. Create Database User:
   - Username: `admin`
   - Password: `admin123` (or your choice)
8. Choose "Connect your application"
9. Copy the connection string
10. Replace `<password>` with your password

Example connection string:
```
mongodb+srv://admin:admin123@cluster0.xxxxx.mongodb.net/registration?retryWrites=true&w=majority
```

## Step 2: Backend Setup (2 minutes)

```bash
# Open terminal in project root
cd backend

# Install dependencies
npm install

# Create .env file
echo MONGO_URI=your_mongodb_connection_string > .env
echo JWT_SECRET=mysecretkey123456789 >> .env
echo PORT=5000 >> .env

# Or manually create .env file with:
# MONGO_URI=mongodb+srv://admin:admin123@cluster0.xxxxx.mongodb.net/registration
# JWT_SECRET=mysecretkey123456789
# PORT=5000

# Start backend server
npm start
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

## Step 3: Frontend Setup (2 minutes)

```bash
# Open NEW terminal in project root
cd frontend

# Install dependencies
npm install

# Start React app
npm start
```

Browser will automatically open at `http://localhost:3000`

## Step 4: Test the Application

### Register a User:
1. Fill in the registration form
2. Use any email (e.g., `test@example.com`)
3. Password minimum 6 characters
4. Click "Register"

### Login:
1. Use the email and password you just registered
2. Click "Login"
3. You'll be redirected to your profile page

### View Profile:
- See your user information
- Click "Logout" to sign out

## 🎉 That's it! Your app is running!

## Common Issues:

**Backend won't start:**
- Make sure MongoDB connection string is correct in .env
- Check if port 5000 is available

**Frontend won't start:**
- Make sure backend is running first
- Check if port 3000 is available

**Can't register:**
- Make sure backend is running
- Check browser console for errors
- Verify MongoDB Atlas IP whitelist includes your IP

## Need Help?

Check the main README.md for detailed documentation and troubleshooting.
