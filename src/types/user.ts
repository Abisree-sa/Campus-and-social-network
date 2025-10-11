// Define user roles for the application
export enum UserRole {
  STUDENT = 'student',
  ALUMNI = 'alumni',
  FACULTY = 'faculty',
  ADMIN = 'admin'
}

// User interface - basic user data
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  profilePicture?: string;
  department?: string;
  createdAt: string;
  updatedAt: string;
}

// Extended user profile with additional details
export interface UserProfile extends User {
  bio?: string;
  skills: string[];
  graduationYear?: number;
  linkedin?: string;
  github?: string;
  interests: string[];
  visibilitySettings: {
    email: boolean;
    skills: boolean;
    contacts: boolean;
  };
}

// Connection between users
export interface Connection {
  id: string;
  requesterId: string;
  recipientId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  requester?: User;
  recipient?: User;
}

// Mentorship relationship
export interface Mentorship {
  id: string;
  mentorId: string;
  menteeId: string;
  status: 'pending' | 'active' | 'completed' | 'rejected';
  focusArea: string[];
  message?: string;
  createdAt: string;
  mentor?: UserProfile;
  mentee?: UserProfile;
}