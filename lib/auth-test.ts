// This is a test file to verify Firebase authentication integration
// Run this in the browser console or create a test page

import {
  signUpUser,
  signUpInstitution,
  signInUser,
  signInInstitution,
} from "@/lib/auth";

// Test user signup
export const testUserSignup = async () => {
  try {
    const result = await signUpUser({
      email: "testuser@example.com",
      phoneNumber: "+91 9876543210",
      password: "testpassword123",
    });
    console.log("User signup successful:", result);
  } catch (error) {
    console.error("User signup failed:", error);
  }
};

// Test institution signup
export const testInstitutionSignup = async () => {
  try {
    const result = await signUpInstitution({
      email: "testinst@example.com",
      password: "testpassword123",
      companyId: "COMP123456",
      gstNumber: "22AAAAA0000A1Z5",
      companyWebsite: "https://testcompany.com",
      linkedinUrl: "https://linkedin.com/company/testcompany",
    });
    console.log("Institution signup successful:", result);
  } catch (error) {
    console.error("Institution signup failed:", error);
  }
};

// Test user login
export const testUserLogin = async () => {
  try {
    const result = await signInUser("testuser@example.com", "testpassword123");
    console.log("User login successful:", result);
  } catch (error) {
    console.error("User login failed:", error);
  }
};

// Test institution login
export const testInstitutionLogin = async () => {
  try {
    const result = await signInInstitution({
      email: "testinst@example.com",
      password: "testpassword123",
    });
    console.log("Institution login successful:", result);
  } catch (error) {
    console.error("Institution login failed:", error);
  }
};

// Password validation tests
export const testPasswordValidation = () => {
  const { validatePassword } = require("@/lib/auth");

  console.log("Valid password:", validatePassword("ValidPass123!"));
  console.log("Too short:", validatePassword("123"));
  console.log(
    "Invalid characters:",
    validatePassword("password with emoji 😀")
  );
};
