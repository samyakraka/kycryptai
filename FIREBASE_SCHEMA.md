# KYCryptAI Firebase Database Schema

## Authentication

We use Firebase Authentication for user management with email/password authentication.

## Firestore Collections

### `users` Collection

Stores user data for individual users.

**Document ID**: User's Firebase Auth UID
**Fields**:

```typescript
{
  email: string; // User's email address
  phoneNumber: string; // User's phone number (+91 format)
  firstName?: string; // User's first name (optional)
  lastName?: string; // User's last name (optional)
  address?: string; // User's address (optional)
  dateOfBirth?: string; // User's date of birth in YYYY-MM-DD format (optional)
  profileImage?: string; // Base64 encoded profile image (optional, max 1MB)
  userType: "user"; // Fixed value to identify user type
  isAdmin: boolean; // Whether user has admin privileges (optional, defaults to false)
  user_kyc_id?: string; // User's unique KYC ID (optional, set manually)
  kycLastViewedAt?: Timestamp; // Last time user viewed their KYC ID (optional)
  kycViewCount?: number; // Number of times user has viewed their KYC ID (optional, defaults to 0)
  createdAt: Timestamp; // Account creation timestamp
  updatedAt: Timestamp; // Last update timestamp
}
```

**Example Document**:

```json
{
  "email": "john.doe@example.com",
  "phoneNumber": "+91 9876543210",
  "firstName": "John",
  "lastName": "Doe",
  "address": "123 Main Street, Mumbai, Maharashtra, India",
  "dateOfBirth": "1990-01-15",
  "profileImage": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD...",
  "userType": "user",
  "isAdmin": false,
  "user_kyc_id": "KYC2024001234567890",
  "kycLastViewedAt": "2024-01-15T10:30:00Z",
  "kycViewCount": 1,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### `institutions` Collection

Stores institution/company data.

**Document ID**: Institution's Firebase Auth UID
**Fields**:

```typescript
{
  email: string; // Institution's email address
  companyId: string; // Unique company identifier
  gstNumber: string; // Company GST registration number
  companyWebsite: string; // Company website URL
  linkedinUrl: string; // LinkedIn company page URL
  userType: "institution"; // Fixed value to identify user type
  createdAt: Timestamp; // Account creation timestamp
  updatedAt: Timestamp; // Last update timestamp
}
```

**Example Document**:

```json
{
  "email": "contact@company.com",
  "companyId": "COMP123456",
  "gstNumber": "22AAAAA0000A1Z5",
  "companyWebsite": "https://company.com",
  "linkedinUrl": "https://linkedin.com/company/yourcompany",
  "userType": "institution",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

## Future Collections (To be implemented)

### `kyc_documents` Collection

For storing KYC document verification data.

### `verification_requests` Collection

For managing KYC verification requests between users and institutions.

### `audit_logs` Collection

For tracking all verification activities and changes.

## Admin Access

Admin users are regular users with the `isAdmin` field set to `true`. Admin users have access to:

- Admin dashboard with system-wide analytics
- User management (view all users and institutions)
- Fraud alert monitoring
- System settings and configuration

**Creating Admin Users**: Admin status is controlled by the `isAdmin` boolean field. This should be set manually in the database or through secure admin functions.

## Security Rules

- Users can only read/write their own documents
- Institutions can only read/write their own documents
- Admin users have read access to user and institution collections for management purposes
- Cross-collection access will be controlled based on verification relationships

## Password Requirements

- Minimum 8 characters
- Must contain only valid ASCII characters (letters, digits, symbols)
- Hashed and stored securely by Firebase Authentication

## Authentication Flow

1. **Signup**: Create Firebase Auth account → Store additional data in Firestore
2. **Login**: Authenticate with Firebase → Retrieve user data from Firestore
3. **Session**: Maintain authentication state with Firebase Auth state listener
4. **Logout**: Sign out from Firebase Auth → Clear local state

## Phone OTP Integration (Future)

Currently using email authentication. Phone OTP will be implemented using:

- Firebase Phone Authentication
- OTP verification during signup
- Phone number as primary identifier for users
