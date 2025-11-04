# Firebase Google Authentication Setup

This guide will help you set up Google authentication using Firebase in your translation platform.

## Prerequisites

1. A Google account
2. A Firebase project

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or select an existing project
3. Follow the setup wizard to create your project

## Step 2: Enable Authentication

1. In your Firebase project console, go to "Authentication" in the left sidebar
2. Click "Get started"
3. Go to the "Sign-in method" tab
4. Click on "Google" provider
5. Enable Google authentication by toggling the switch
6. Add your authorized domain (localhost for development)
7. Save the changes

## Step 3: Get Firebase Configuration

1. In your Firebase project console, go to "Project settings" (gear icon)
2. Scroll down to "Your apps" section
3. Click "Add app" and select "Web" (</>) if you haven't already
4. Register your app with a nickname
5. Copy the Firebase configuration object

## Step 4: Set Environment Variables

1. Create a `.env.local` file in your project root
2. Copy the contents from `env.example` and replace with your actual Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Step 5: Install Dependencies

Run the following command to install Firebase:

```bash
npm install firebase
```

## Step 6: Test the Implementation

1. Start your development server: `npm run dev`
2. Click the "Sign In" button in the header
3. Click the Google icon to sign in with Google
4. You should be redirected to Google's authentication page
5. After successful authentication, you'll see your profile picture and email in the header

## Features Implemented

- ✅ Google authentication with popup
- ✅ User state management with React Context
- ✅ Automatic authentication state persistence
- ✅ User profile display with avatar
- ✅ Sign out functionality
- ✅ Loading states during authentication

## File Structure

```
src/
├── lib/
│   └── firebase.ts          # Firebase configuration and auth functions
├── contexts/
│   └── AuthContext.tsx      # Authentication context provider
└── app/
    ├── components/
    │   └── Header.tsx       # Updated header with auth UI
    └── (main)/
        └── providers.tsx    # Updated providers with AuthProvider
```

## Troubleshooting

1. **"Firebase not initialized" error**: Make sure your environment variables are correctly set
2. **"Popup blocked" error**: Ensure popups are allowed in your browser
3. **"Invalid domain" error**: Add your domain to authorized domains in Firebase console
4. **"API key not found" error**: Check that your environment variables are prefixed with `NEXT_PUBLIC_`

## Security Notes

- Never commit your `.env.local` file to version control
- The Firebase configuration is safe to expose in client-side code as it's designed for public use
- Always validate user authentication on your backend for sensitive operations 