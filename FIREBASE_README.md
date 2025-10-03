# Firebase Integration Setup

## Overview

This project integrates Firebase for authentication and Firestore for database management. The integration supports both user and institution authentication with separate data structures.

## Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in the root directory with your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 2. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Enable Authentication with Email/Password provider
4. Create Firestore database
5. Apply security rules from `firestore.rules`

### 3. Security Rules

Copy the contents of `firestore.rules` to your Firestore security rules in the Firebase Console.

## Features Implemented

### Authentication

- ✅ User signup with email, phone, password
- ✅ Institution signup with email, password, institute ID, website, LinkedIn
- ✅ Email/password login for both user types
- ✅ Password validation (8+ chars, ASCII only)
- ✅ Protected routes with role-based access
- ✅ Authentication state management
- ✅ Auto-redirect based on user type

### Database

- ✅ Firestore collections for users and institutions
- ✅ Secure data storage with proper schema
- ✅ Real-time authentication state sync
- ✅ Type-safe interfaces for all data structures

### UI/UX

- ✅ Loading states during authentication
- ✅ Error handling with user-friendly messages
- ✅ Success feedback and auto-redirect
- ✅ Form validation and controlled inputs
- ✅ Responsive design with proper styling

## Usage

### Authentication Hook

```typescript
import { useAuth } from "@/hooks/use-auth";

function MyComponent() {
  const { user, userData, loading, signOut } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login</div>;

  return (
    <div>
      <p>Welcome {userData?.email}</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

### Protected Routes

```typescript
import { ProtectedRoute } from "@/components/protected-route";

function UserDashboard() {
  return (
    <ProtectedRoute requiredUserType="user">
      <div>User Dashboard Content</div>
    </ProtectedRoute>
  );
}
```

### Authentication Functions

```typescript
import { signUpUser, signInUser, signOutUser } from "@/lib/auth";

// Sign up user
const result = await signUpUser({
  email: "user@example.com",
  phoneNumber: "+91 9876543210",
  password: "securepassword",
});

// Sign in user
const result = await signInUser("user@example.com", "securepassword");

// Sign out
await signOutUser();
```

## Future Enhancements

### Phone OTP Authentication

- Phone number verification during signup
- OTP-based login for users
- SMS integration with Firebase Phone Auth

### Additional Features

- Password reset functionality
- Email verification
- Social authentication (Google, etc.)
- Multi-factor authentication
- Session management improvements

## File Structure

```
lib/
├── firebase.ts          # Firebase configuration
├── auth.ts             # Authentication functions
hooks/
├── use-auth.tsx        # Authentication hook
components/
├── auth/
│   ├── login-form.tsx  # Login form component
│   └── signup-form.tsx # Signup form component
├── protected-route.tsx # Protected route wrapper
└── auth-redirect.tsx   # Auth redirect handler
```

## Error Handling

All authentication functions include comprehensive error handling:

- Network errors
- Invalid credentials
- Weak passwords
- Duplicate accounts
- Firebase service errors

## Security

- Passwords are hashed by Firebase Authentication
- Firestore security rules prevent unauthorized access
- Client-side validation with server-side enforcement
- HTTPS-only communication
- Secure token management
