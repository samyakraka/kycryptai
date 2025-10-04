import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "./firebase";

// Password validation function
export const validatePassword = (
  password: string
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  }

  // Check for valid ASCII characters only (letters, digits, symbols)
  const asciiRegex = /^[\x20-\x7E]*$/;
  if (!asciiRegex.test(password)) {
    errors.push("Password must contain only valid ASCII characters");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// User signup interface
export interface UserSignupData {
  email: string;
  phoneNumber: string;
  password: string;
  isAdmin?: boolean; // Optional admin flag, defaults to false
}

// Institution signup interface
export interface InstitutionSignupData {
  email: string;
  password: string;
  companyId: string;
  gstNumber: string;
  companyWebsite: string;
  linkedinUrl: string;
}

// User login interface
export interface UserLoginData {
  phoneNumber: string;
  password: string;
}

// Institution login interface
export interface InstitutionLoginData {
  email: string;
  password: string;
}

// Sign up user
export const signUpUser = async (userData: UserSignupData) => {
  try {
    // Validate password
    const passwordValidation = validatePassword(userData.password);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.errors.join(", "));
    }

    // Create user with Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      userData.email,
      userData.password
    );

    const user = userCredential.user;

    // Store additional user data in Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: userData.email,
      phoneNumber: userData.phoneNumber,
      userType: "user",
      isAdmin: userData.isAdmin || false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { user, success: true };
  } catch (error: any) {
    console.error("Error signing up user:", error);
    throw new Error(error.message || "Failed to create user account");
  }
};

// Sign up institution
export const signUpInstitution = async (
  institutionData: InstitutionSignupData
) => {
  try {
    // Validate password
    const passwordValidation = validatePassword(institutionData.password);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.errors.join(", "));
    }

    // Create institution with Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      institutionData.email,
      institutionData.password
    );

    const user = userCredential.user;

    // Store additional institution data in Firestore
    await setDoc(doc(db, "institutions", user.uid), {
      email: institutionData.email,
      companyId: institutionData.companyId,
      gstNumber: institutionData.gstNumber,
      companyWebsite: institutionData.companyWebsite,
      linkedinUrl: institutionData.linkedinUrl,
      userType: "institution",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { user, success: true };
  } catch (error: any) {
    console.error("Error signing up institution:", error);
    throw new Error(error.message || "Failed to create institution account");
  }
};

// Sign in user (using email for now, will be updated for phone later)
export const signInUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid));

    if (!userDoc.exists()) {
      throw new Error("User data not found");
    }

    return { user, userData: userDoc.data(), success: true };
  } catch (error: any) {
    console.error("Error signing in user:", error);
    throw new Error(error.message || "Failed to sign in");
  }
};

// Sign in institution
export const signInInstitution = async (
  institutionData: InstitutionLoginData
) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      institutionData.email,
      institutionData.password
    );
    const user = userCredential.user;

    // Get institution data from Firestore
    const institutionDoc = await getDoc(doc(db, "institutions", user.uid));

    if (!institutionDoc.exists()) {
      throw new Error("Institution data not found");
    }

    return { user, institutionData: institutionDoc.data(), success: true };
  } catch (error: any) {
    console.error("Error signing in institution:", error);
    throw new Error(error.message || "Failed to sign in");
  }
};

// Sign out
export const signOutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    console.error("Error signing out:", error);
    throw new Error(error.message || "Failed to sign out");
  }
};

// Get current user data
export const getCurrentUserData = async (user: User) => {
  try {
    // Try to get user data first
    const userDoc = await getDoc(doc(db, "users", user.uid));
    if (userDoc.exists()) {
      const userData = userDoc.data();
      return {
        ...userData,
        userType: userData.isAdmin ? "admin" : "user",
      };
    }

    // If not a user, try institution
    const institutionDoc = await getDoc(doc(db, "institutions", user.uid));
    if (institutionDoc.exists()) {
      return { ...institutionDoc.data(), userType: "institution" };
    }

    throw new Error("User data not found");
  } catch (error: any) {
    console.error("Error getting user data:", error);
    throw new Error(error.message || "Failed to get user data");
  }
};

// Admin management functions
export const makeUserAdmin = async (userId: string) => {
  try {
    await setDoc(
      doc(db, "users", userId),
      {
        isAdmin: true,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return { success: true };
  } catch (error: any) {
    console.error("Error making user admin:", error);
    throw new Error(error.message || "Failed to make user admin");
  }
};

export const removeUserAdmin = async (userId: string) => {
  try {
    await setDoc(
      doc(db, "users", userId),
      {
        isAdmin: false,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return { success: true };
  } catch (error: any) {
    console.error("Error removing user admin:", error);
    throw new Error(error.message || "Failed to remove user admin");
  }
};

// KYC ID management functions
export const setUserKYCId = async (userId: string, kycId: string) => {
  try {
    await setDoc(
      doc(db, "users", userId),
      {
        user_kyc_id: kycId,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return { success: true };
  } catch (error: any) {
    console.error("Error setting user KYC ID:", error);
    throw new Error(error.message || "Failed to set KYC ID");
  }
};

export const canViewKYCId = (lastViewedAt: Date | null): boolean => {
  if (!lastViewedAt) return true;

  const now = new Date();
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(now.getFullYear() - 1);

  return lastViewedAt <= oneYearAgo;
};
