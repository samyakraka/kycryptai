# KYC ID Viewer Feature

## Overview

The KYC ID Viewer component allows users to view their unique KYC identification number with security restrictions. Users can only view their KYC ID once per year to maintain security and prevent unauthorized access.

## Features

- **Once-per-year viewing**: Users can only reveal their KYC ID once every 365 days
- **Auto-hide security**: KYC ID automatically hides after 30 seconds when revealed
- **View tracking**: System tracks when and how many times the KYC ID has been viewed
- **Time remaining display**: Shows users when they can next view their KYC ID
- **Security notices**: Provides clear information about security measures

## Database Schema

The feature uses the following additional fields in the `users` collection:

```typescript
{
  user_kyc_id?: string; // User's unique KYC ID (set manually by admin)
  kycLastViewedAt?: Timestamp; // Last time user viewed their KYC ID
  kycViewCount?: number; // Number of times user has viewed their KYC ID
}
```

## Setting Up KYC IDs

Since KYC IDs are manually entered in the database, admins need to add them directly to user documents:

### Option 1: Firebase Console

1. Go to Firebase Console → Firestore Database
2. Navigate to the `users` collection
3. Select the user document
4. Add field: `user_kyc_id` with the KYC ID value

### Option 2: Using the utility function

```typescript
import { setUserKYCId } from "@/lib/auth";

// Set KYC ID for a user
await setUserKYCId(userId, "KYC2024001234567890");
```

## Component Usage

The KYC ID Viewer is automatically included in the user dashboard. It will:

1. **Show nothing** if no KYC ID is set for the user
2. **Show "Reveal ID" button** if user hasn't viewed their KYC ID in the past year
3. **Show time remaining** if user has viewed their KYC ID within the past year
4. **Display view statistics** including view count and last viewed date

## Security Features

### 1. Time-based Restrictions

- Users can only view their KYC ID once every 365 days
- The system calculates eligibility based on the last viewed timestamp

### 2. Auto-hide Protection

- KYC ID automatically hides after 30 seconds
- Users are advised to take a screenshot if they need to save it

### 3. View Logging

- Every view attempt is logged with timestamp
- View count is tracked and displayed to the user

### 4. Error Handling

- Graceful error handling for database operations
- User-friendly error messages
- Toast notifications for user feedback

## Technical Implementation

### Component Structure

```
components/user/kyc-id-viewer.tsx
├── KYC ID Display (hidden by default)
├── Reveal Button (conditional)
├── View Statistics
├── Time Remaining Alert
├── Security Notices
└── Error Handling
```

### Key Functions

- `checkViewEligibility()`: Determines if user can view KYC ID
- `calculateTimeRemaining()`: Calculates time until next view
- `handleRevealKYC()`: Handles the reveal action and updates database

### State Management

- `kycId`: The actual KYC ID string
- `isVisible`: Whether KYC ID is currently visible
- `canView`: Whether user is eligible to view
- `viewData`: Object containing view history
- `timeRemaining`: Human-readable time until next view

## User Experience

### First Time View

- Shows informational alert about one-year restriction
- Clear "Reveal ID" button
- Security guidelines displayed

### Subsequent Views

- Shows last viewed date and view count
- Displays time remaining until next view
- Clear indication that ID is hidden

### Security Reminders

- Constant reminder about auto-hide feature
- Instructions to take screenshot if needed
- Clear explanation of annual viewing limit

## Error States

### No KYC ID

- Shows alert that no KYC ID is found
- Suggests contacting support

### Database Errors

- Toast notifications for connection issues
- Graceful fallback behavior
- Error logging for debugging

## Future Enhancements

1. **Admin Interface**: Create admin panel to set/manage KYC IDs
2. **Email Notifications**: Send email when KYC ID is viewed
3. **Audit Logs**: More detailed logging for compliance
4. **Security Alerts**: Notify of suspicious viewing patterns
5. **Backup Viewing**: Emergency access mechanism for support

## Testing

To test the feature:

1. Set a `user_kyc_id` in the database for a test user
2. Log in as that user and navigate to the dashboard
3. Click "Reveal ID" to test the viewing functionality
4. Verify that the ID becomes hidden after viewing
5. Check that subsequent attempts show time remaining

## Maintenance

- Monitor view patterns for unusual activity
- Regularly update security measures
- Keep documentation updated with schema changes
- Review and update time restrictions as needed
