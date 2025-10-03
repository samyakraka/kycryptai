// Admin user creation utility
// This file contains functions to create admin users for development/testing

import { signUpUser } from "@/lib/auth";

// Test function to create an admin user - use this for development only
export const createTestAdmin = async () => {
  try {
    const result = await signUpUser({
      email: "admin@kycryptai.com",
      phoneNumber: "+91 9999999999",
      password: "admin123456", // Use a secure password in production
      isAdmin: true,
    });

    console.log("Admin user created successfully:", result);
    return result;
  } catch (error) {
    console.error("Error creating admin user:", error);
    throw error;
  }
};

// Example usage:
// Import this function in a test component or run in browser console:
// import { createTestAdmin } from "@/lib/create-admin";
// createTestAdmin().then(console.log).catch(console.error);
