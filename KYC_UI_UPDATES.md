# KYC Documents UI Updates - Version 2.0

## Overview

Updated the KYC verification system to use a **percentage-based authenticity logic** based only on Aadhaar, PAN, and Voter ID documents (removed Utility Bill). The system now calculates verification percentages and displays appropriate status indicators.

## New Verification Logic

### Document Set (Updated)

Only these 3 documents are now considered for KYC verification:

- **Aadhaar Card** - Identity proof
- **PAN Card** - Tax identification
- **Voter ID** - Identity proof

### Percentage Calculation

The authenticity percentage is calculated as:

```
Percentage = (Number of Verified Documents / Total Documents) × 100
```

**Verification States:**

- **0% KYC Verified** - No documents verified (no badge shown)
- **33% KYC Verified** - 1 out of 3 documents verified (Yellow badge)
- **66% KYC Verified** - 2 out of 3 documents verified (Blue badge)
- **100% KYC Verified** - All 3 documents verified (Green badge)

## Key Changes Made

### 1. Upload Documents Panel (`/components/user/upload-documents-panel.tsx`)

**Updated Verification Logic:**

```typescript
// Calculate KYC completion status and percentage
const verificationStats = useMemo(() => {
  const verifiedCount = documentTypes.filter(
    (doc) => userVerifications[doc.id]?.verified === true
  ).length;
  const totalCount = documentTypes.length;
  const percentage = Math.round((verifiedCount / totalCount) * 100);
  const allVerified = verifiedCount === totalCount;

  return {
    verifiedCount,
    totalCount,
    percentage,
    allVerified,
  };
}, [userVerifications]);
```

**Dynamic Badge Display:**

```typescript
{
  verificationStats.percentage > 0 && (
    <Badge
      className={`px-4 py-2 text-sm font-medium ${
        verificationStats.percentage === 100
          ? "bg-green-100 text-green-800 border-green-200"
          : verificationStats.percentage >= 66
          ? "bg-blue-100 text-blue-800 border-blue-200"
          : "bg-yellow-100 text-yellow-800 border-yellow-200"
      }`}
    >
      <Shield className="h-4 w-4 mr-2" />
      {verificationStats.percentage}% KYC Verified
    </Badge>
  );
}
```

### 2. Confidence Score Widget (`/components/user/confidence-score-widget.tsx`)

**Real-time Firebase Integration:**

- Now connects to Firebase to get actual verification data
- Calculates percentage based on verified documents from database
- Animates score changes when verification status updates

**Updated Logic:**

```typescript
// Listen to user verification data from Firebase
useEffect(() => {
  if (!user) return;

  const unsubscribe = onSnapshot(doc(db, "users", user.uid), (doc) => {
    if (doc.exists()) {
      const userData = doc.data();
      if (userData.verifications) {
        setUserVerifications(userData.verifications);
        // Calculate percentage based on verified documents
        const verifiedCount = documentTypes.filter(
          (docType) => userData.verifications[docType.id]?.verified === true
        ).length;
        const percentage = Math.round(
          (verifiedCount / documentTypes.length) * 100
        );
        setTargetScore(percentage);
      } else {
        setTargetScore(0);
      }
    }
  });

  return () => unsubscribe();
}, [user]);
```

### 3. Verification Tracker (`/components/user/verification-tracker.tsx`)

**Firebase Integration:**

- Removed hardcoded verification data
- Now uses real-time Firebase data to show actual document status
- Displays accurate verification dates from database

**Dynamic Status Display:**

```typescript
const getVerificationStatus = (docId: string): keyof typeof statusConfig => {
  const verification = userVerifications[docId];
  if (verification?.verified === true) {
    return "verified";
  }
  return "pending";
};
```

### 4. Updated Demo Page (`/app/demo/documents/page.tsx`)

**Demonstrates New Percentage System:**

- Shows 66% verification state (2 out of 3 documents verified)
- Displays color-coded badges based on percentage
- Explains the new verification logic with examples

## Database Structure (Unchanged)

Documents are still stored in Firebase with the same structure:

```typescript
verifications: {
  [documentId]: {
    verified: boolean,
    userKycId: string | null,
    expiryDate: string | null,
    cloudUrl: string | null,
    updatedAt: Timestamp,
  }
}
```

## UI States and Visual Indicators

### Badge Colors and Meanings:

- 🟡 **Yellow Badge** (33%): 1/3 documents verified - "Getting started"
- 🔵 **Blue Badge** (66%): 2/3 documents verified - "Almost there"
- 🟢 **Green Badge** (100%): 3/3 documents verified - "Fully verified"

### Individual Document States:

1. **Verified Document**

   - Green border and background tint
   - Green checkmark icon
   - "Verified" status text
   - Download button for verified document
   - Expiry date display (if available)

2. **Unverified Document**
   - Dashed border
   - Upload icon
   - File input and verify button
   - Standard styling

### Confidence Score Display:

- Shows exact percentage (0%, 33%, 66%, or 100%)
- Circular progress indicator
- Real-time updates when verification status changes
- "Authenticity" label

## Components Updated

### Files Modified:

1. `/components/user/upload-documents-panel.tsx` - Percentage-based badge logic
2. `/components/user/confidence-score-widget.tsx` - Firebase integration and percentage calculation
3. `/components/user/verification-tracker.tsx` - Real-time status from Firebase
4. `/components/user/verification-history.tsx` - Removed utility bill reference
5. `/app/demo/documents/page.tsx` - Updated demo to show 66% state

### New Features:

- **Real-time percentage calculation** based on Firebase data
- **Color-coded verification badges** (Yellow/Blue/Green)
- **Dynamic confidence score** that updates with document verification
- **Individual document status tracking** with actual dates
- **Responsive percentage display** across all components

## Benefits of New System

1. **Clear Progress Tracking**: Users can see exactly how much of their KYC is complete
2. **Motivational Design**: Percentage-based system encourages completion
3. **Accurate Status**: Real-time Firebase integration ensures up-to-date information
4. **Simplified Document Set**: Removed utility bill to focus on core identity documents
5. **Consistent Theming**: Color-coded badges provide clear visual feedback
6. **Better UX**: Percentage system is more intuitive than binary verified/unverified

## Technical Implementation

- **Real-time Firebase listeners** for automatic UI updates
- **Percentage calculation logic** consistent across all components
- **Color-coded badge system** with proper contrast and accessibility
- **Responsive design** maintained across all screen sizes
- **TypeScript typing** for proper error handling and development experience
- **Backward compatibility** with existing Firebase document structure

The system now provides a much clearer and more engaging user experience with accurate, real-time verification status tracking.
