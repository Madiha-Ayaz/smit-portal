# Firebase Configuration for Student Attendance System

Your Firebase project is already configured! The student attendance system is set up with your Firebase project credentials. Follow these steps to ensure everything works properly:

## 1. Verify Google Authentication is Enabled

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project "website1-e1d59"
3. Click on "Authentication" in the left sidebar
4. Click on the "Sign-in method" tab
5. Make sure "Google" is enabled (toggle it on if needed)
6. Add your domain (e.g., localhost for development) in the authorized domains
7. Click "Save"

## 2. Current Firebase Configuration

Your application is already configured with these credentials in `src/lib/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCF0jyVx0rpRK4mTtBH5tRoHS9A8VwrHE0",
  authDomain: "website1-e1d59.firebaseapp.com",
  projectId: "website1-e1d59",
  storageBucket: "website1-e1d59.firebasestorage.app",
  messagingSenderId: "635384008511",
  appId: "1:635384008511:web:fedd977ca9d83b5eda8d8a"
};
```

## 3. Environment Variables (Recommended for Production)

For better security in production, you can use environment variables:

Create a `.env` file in your project root:

```
VITE_REACT_APP_FIREBASE_API_KEY=AIzaSyCF0jyVx0rpRK4mTtBH5tRoHS9A8VwrHE0
VITE_REACT_APP_FIREBASE_AUTH_DOMAIN=website1-e1d59.firebaseapp.com
VITE_REACT_APP_FIREBASE_PROJECT_ID=website1-e1d59
VITE_REACT_APP_FIREBASE_STORAGE_BUCKET=website1-e1d59.firebasestorage.app
VITE_REACT_APP_FIREBASE_MESSAGING_SENDER_ID=635384008511
VITE_REACT_APP_FIREBASE_APP_ID=1:635384008511:web:fedd977ca9d83b5eda8d8a
```

## 4. Run the Application

Run your application:

```bash
npm run dev
```

Now you can use Google login in your student attendance system!