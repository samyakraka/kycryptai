// Admin script to set KYC ID for a user
// This should be run by an admin to set up KYC IDs for users

import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

/**
 * Set KYC ID for a user (Admin only)
 * @param userId - The Firebase Auth UID of the user
 * @param kycId - The KYC ID to assign to the user
 */
export const setUserKYCId = async (userId: string, kycId: string) => {
  try {
    await updateDoc(doc(db, "users", userId), {
      user_kyc_id: kycId,
      updatedAt: serverTimestamp(),
    });

    console.log(`Successfully set KYC ID ${kycId} for user ${userId}`);
    return { success: true };
  } catch (error: any) {
    console.error("Error setting KYC ID:", error);
    throw new Error(error.message || "Failed to set KYC ID");
  }
};

/**
 * Generate a sample KYC ID
 * Format: KYC + Year + Sequential number (padded to 12 digits)
 */
export const generateKYCId = (sequentialNumber: number): string => {
  const year = new Date().getFullYear();
  const paddedNumber = sequentialNumber.toString().padStart(12, "0");
  return `KYC${year}${paddedNumber}`;
};

// Example usage:
// const kycId = generateKYCId(1); // KYC2025000000000001
// await setUserKYCId("user-firebase-uid", kycId);

/**
 * Batch set KYC IDs for multiple users
 * @param userIds - Array of user Firebase Auth UIDs
 * @param startingNumber - Starting sequential number for KYC ID generation
 */
export const batchSetKYCIds = async (
  userIds: string[],
  startingNumber: number = 1
) => {
  const results = [];

  for (let i = 0; i < userIds.length; i++) {
    const userId = userIds[i];
    const kycId = generateKYCId(startingNumber + i);

    try {
      await setUserKYCId(userId, kycId);
      results.push({ userId, kycId, success: true });
    } catch (error: any) {
      results.push({ userId, kycId, success: false, error: error.message });
    }
  }

  return results;
};

// Example batch usage:
// const userIds = ["uid1", "uid2", "uid3"];
// const results = await batchSetKYCIds(userIds, 1);
// console.log(results);
