import axios from 'axios';
import { UserRole } from '@/types/user';

// This is a mock service for authentication
// In a real application, this would connect to a backend API

const API_URL = 'https://api.example.com';

// Mock data for demonstration
const mockUsers = [
  {
    id: '1',
    name: 'John Student',
    email: 'student@university.edu',
    password: 'password123',
    role: 'student' as UserRole,
    department: 'Computer Science',
    graduationYear: 2025,
  },
  {
    id: '2',
    name: 'Jane Faculty',
    email: 'faculty@university.edu',
    password: 'password123',
    role: 'faculty' as UserRole,
    department: 'Computer Science',
  },
  {
    id: '3',
    name: 'Bob Alumni',
    email: 'alumni@university.edu',
    password: 'password123',
    role: 'alumni' as UserRole,
    department: 'Computer Science',
    graduationYear: 2020,
  },
  {
    id: '4',
    name: 'Alice Admin',
    email: 'admin@university.edu',
    password: 'password123',
    role: 'admin' as UserRole,
  },
];

interface LoginResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    department?: string;
    graduationYear?: number;
  };
  token: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  department?: string;
  graduationYear?: number;
}

const generateToken = (user: any) => {
  // In a real app, this would be a JWT token
  return btoa(JSON.stringify({
    id: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  }));
};

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    const token = generateToken(user);

    return {
      user: userWithoutPassword,
      token,
    };
  },

  async register(userData: RegisterData): Promise<LoginResponse> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Check if user already exists
    if (mockUsers.some(u => u.email === userData.email)) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser = {
      id: (mockUsers.length + 1).toString(),
      ...userData,
    };

    // In a real app, this would add the user to a database
    mockUsers.push(newUser);

    const { password: _, ...userWithoutPassword } = newUser;
    const token = generateToken(newUser);

    return {
      user: userWithoutPassword,
      token,
    };
  },

  async getCurrentUser() {
    const token = localStorage.getItem('token');
    
    if (!token) {
      return null;
    }

    try {
      // Decode the token (in a real app, you would verify the JWT)
      const decoded = JSON.parse(atob(token));
      
      // Check if token is expired
      if (decoded.exp < Date.now()) {
        localStorage.removeItem('token');
        return null;
      }

      // Find the user
      const user = mockUsers.find(u => u.id === decoded.id);
      if (!user) {
        return null;
      }

      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      console.error('Failed to decode token:', error);
      localStorage.removeItem('token');
      return null;
    }
  },

  setAuthHeader() {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }
};