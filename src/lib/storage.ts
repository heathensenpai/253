// Simple file-based storage for user credentials
import fs from 'fs';
import path from 'path';

// Path to users.json file
const USERS_PATH = path.join(process.cwd(), 'users.json');

export interface StoredUser {
  email: string;
  password: string;
  createdAt: string;
}

/**
 * Initialize users.json file if it doesn't exist
 */
function initializeUsersFile(): void {
  if (!fs.existsSync(USERS_PATH)) {
    fs.writeFileSync(USERS_PATH, JSON.stringify({ users: [] }, null, 2));
  }
}

/**
 * Read users from storage
 * @returns Array of users
 */
export function getUsers(): StoredUser[] {
  initializeUsersFile();
  try {
    const fileContent = fs.readFileSync(USERS_PATH, 'utf-8');
    const data = JSON.parse(fileContent);
    return data.users || [];
  } catch (error) {
    console.error('Error reading users.json:', error);
    return [];
  }
}

/**
 * Find user by email
 * @param email - User email
 * @returns User object or null if not found
 */
export function findUserByEmail(email: string): StoredUser | null {
  const users = getUsers();
  return users.find(user => user.email === email) || null;
}

/**
 * Create a new user
 * @param email - User email
 * @param hashedPassword - Hashed password
 * @returns Created user object
 */
export function createUser(email: string, hashedPassword: string): StoredUser {
  initializeUsersFile();
  const users = getUsers();
  
  const newUser: StoredUser = {
    email,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  fs.writeFileSync(USERS_PATH, JSON.stringify({ users }, null, 2));
  
  return newUser;
}

/**
 * Check if any users exist in the system
 * @returns True if users exist, false otherwise
 */
export function hasUsers(): boolean {
  const users = getUsers();
  return users.length > 0;
}

