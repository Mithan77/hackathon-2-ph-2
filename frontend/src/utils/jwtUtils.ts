// Utility functions for handling JWT tokens
import { jwtDecode } from 'jwt-decode';

// Function to check if a JWT token is expired
export const isTokenExpired = (token: string): boolean => {
  try {
    const decodedToken: any = jwtDecode(token);
    const currentTime = Date.now() / 1000; // Convert to seconds

    // Check if the token's expiration time is less than current time
    return decodedToken.exp < currentTime;
  } catch (error) {
    console.error('Error decoding token:', error);
    // If there's an error decoding, treat as expired
    return true;
  }
};

// Function to get the expiration time of a JWT token
export const getTokenExpiration = (token: string): Date | null => {
  try {
    const decodedToken: any = jwtDecode(token);
    // Convert the expiration time from seconds to milliseconds
    return new Date(decodedToken.exp * 1000);
  } catch (error) {
    console.error('Error getting token expiration:', error);
    return null;
  }
};

// Function to get the user ID from a JWT token
export const getUserIdFromToken = (token: string): string | null => {
  try {
    const decodedToken: any = jwtDecode(token);
    return decodedToken.sub || null; // 'sub' is the standard claim for subject/user ID
  } catch (error) {
    console.error('Error getting user ID from token:', error);
    return null;
  }
};

// Function to get user email from a JWT token
export const getUserEmailFromToken = (token: string): string | null => {
  try {
    const decodedToken: any = jwtDecode(token);
    return decodedToken.email || null;
  } catch (error) {
    console.error('Error getting user email from token:', error);
    return null;
  }
};

// Function to check if a token will expire within a certain time window (in minutes)
export const willTokenExpireSoon = (token: string, minutes: number = 5): boolean => {
  const expirationTime = getTokenExpiration(token);
  if (!expirationTime) {
    return true; // If we can't get expiration, assume it will expire soon
  }
  
  const timeUntilExpiration = (expirationTime.getTime() - Date.now()) / (1000 * 60); // Convert to minutes
  return timeUntilExpiration <= minutes;
};