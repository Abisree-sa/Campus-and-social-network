import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { UserRole } from '@/types/user';

const currentYear = new Date().getFullYear();

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid institutional email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Please confirm your password'),
  role: z.enum(['student', 'alumni', 'faculty']),
  department: z.string().optional(),
  graduationYear: z.string().optional(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
  const { register, isAuthenticated, error, loading } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  
  const { 
    register: registerField, 
    handleSubmit, 
    formState: { errors },
    watch
  } = useForm<RegisterFormData>();

  const selectedRole = watch('role');

  const onSubmit = async (data: RegisterFormData) => {
    setFormError(null);
    try {
      const graduationYear = data.graduationYear ? parseInt(data.graduationYear) : undefined;
      
      await register({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role as UserRole,
        department: data.department,
        graduationYear
      });
    } catch (err) {
      setFormError('Failed to register. Please try again.');
    }
  };

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  const departments = [
    'Computer Science',
    'Engineering',
    'Business',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Arts & Humanities',
    'Social Sciences',
    'Medicine',
    'Law'
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 px-4 py-12">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center">
            <div className="bg-primary-600 text-white h-12 w-12 rounded-md flex items-center justify-center font-bold text-2xl">
              C
            </div>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-secondary-900">Create your account</h1>
          <p className="mt-1 text-secondary-600">Join your campus community network</p>
        </div>

        {(error || formError) && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
            {error || formError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="form-label">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="Jane Doe"
                {...registerField('name', { required: 'Name is required' })}
              />
              {errors.name && (
                <p className="form-error">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="form-label">
                Institutional Email
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="your.name@university.edu"
                {...registerField('email', { required: 'Email is required' })}
              />
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
              <p className="mt-1 text-xs text-secondary-500">
                Must be a valid institutional email address
              </p>
            </div>

            <div>
              <label htmlFor="role" className="form-label">
                I am a:
              </label>
              <select
                id="role"
                className="form-input"
                {...registerField('role', { required: 'Role is required' })}
              >
                <option value="">Select your role</option>
                <option value="student">Student</option>
                <option value="alumni">Alumni</option>
                <option value="faculty">Faculty Member</option>
              </select>
              {errors.role && (
                <p className="form-error">{errors.role.message}</p>
              )}
            </div>

            {selectedRole && (
              <div>
                <label htmlFor="department" className="form-label">
                  Department
                </label>
                <select
                  id="department"
                  className="form-input"
                  {...registerField('department')}
                >
                  <option value="">Select your department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(selectedRole === 'student' || selectedRole === 'alumni') && (
              <div>
                <label htmlFor="graduationYear" className="form-label">
                  {selectedRole === 'student' ? 'Expected Graduation Year' : 'Graduation Year'}
                </label>
                <select
                  id="graduationYear"
                  className="form-input"
                  {...registerField('graduationYear')}
                >
                  <option value="">Select year</option>
                  {Array.from({ length: 15 }, (_, i) => {
                    const year = currentYear - 10 + i;
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <div>
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="********"
                {...registerField('password', { required: 'Password is required' })}
              />
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
              <p className="mt-1 text-xs text-secondary-500">
                Must be at least 8 characters
              </p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                className="form-input"
                placeholder="********"
                {...registerField('confirmPassword', { required: 'Please confirm your password' })}
              />
              {errors.confirmPassword && (
                <p className="form-error">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <span className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin mr-2"></span>
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-secondary-600">Already have an account? </span>
          <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
            Sign in
          </Link>
        </div>

        <div className="mt-8 text-xs text-center text-secondary-500">
          By signing up, you agree to our{' '}
          <Link to="/terms" className="text-primary-600 hover:underline">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="text-primary-600 hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
};

export default React.memo(RegisterPage);