# Firebase Configuration for Student Attendance System

To use Google authentication in your student attendance system, you need to set up Firebase. Follow these steps:

## 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup steps to create your project

## 2. Enable Google Authentication

1. In Firebase Console, go to your project
2. Click on "Authentication" in the left sidebar
3. Click on the "Sign-in method" tab
4. Click on "Google" and enable it
5. Add your domain (e.g., localhost for development) in the authorized domains
6. Click "Save"

## 3. Get Your Firebase Configuration

1. In Firebase Console, go to your project settings
2. Scroll down to "Your apps" section
3. Click on the web app (</> icon)
4. Copy the Firebase configuration object values

## 4. Update the Firebase Configuration File

Replace the placeholder values in `src/lib/firebase.js` with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your_actual_api_key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your_sender_id",
  appId: "your_app_id"
};
```

## 5. Install Firebase CLI (Optional)

If you want to use Firebase CLI tools:

```bash
npm install -g firebase-tools
```

## 6. Environment Variables (Recommended)

For better security, you can use environment variables:

Create a `.env` file in your project root:

```
VITE_REACT_APP_FIREBASE_API_KEY=your_api_key
VITE_REACT_APP_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_REACT_APP_FIREBASE_PROJECT_ID=your-project-id
VITE_REACT_APP_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_REACT_APP_FIREBASE_APP_ID=your_app_id
```

Then update your firebase.js file to use environment variables:

```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_REACT_APP_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_REACT_APP_FIREBASE_APP_ID
};
```

## 7. Run the Application

After configuring Firebase, run your application:

```bash
npm run dev
```

Now you can use Google login in your student attendance system!