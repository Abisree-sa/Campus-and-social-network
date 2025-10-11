import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { z } from 'zod';
import { useForm } from 'react-hook-form';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage: React.FC = () => {
  const { login, error, loading, isAuthenticated } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setFormError(null);
    try {
      await login(data.email, data.password);
    } catch (err) {
      setFormError('Failed to log in. Please check your credentials.');
    }
  };

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary-50 px-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center">
            <div className="bg-primary-600 text-white h-12 w-12 rounded-md flex items-center justify-center font-bold text-2xl">
              C
            </div>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-secondary-900">Welcome back</h1>
          <p className="mt-1 text-secondary-600">Sign in to your campus social network</p>
        </div>

        {(error || formError) && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
            {error || formError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="your.name@university.edu"
                {...register('email', { required: 'Email is required' })}
              />
              {errors.email && (
                <p className="form-error">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="********"
                {...register('password', { required: 'Password is required' })}
              />
              {errors.password && (
                <p className="form-error">{errors.password.message}</p>
              )}
              <div className="mt-1 text-right">
                <Link to="/forgot-password" className="text-xs text-primary-600 hover:text-primary-700">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <span className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin mr-2"></span>
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-secondary-600">Don't have an account? </span>
          <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
            Sign up
          </Link>
        </div>
        
        {/* Demo accounts for testing */}
        <div className="mt-8 border-t border-secondary-200 pt-4">
          <p className="text-xs text-secondary-500 mb-2">Demo accounts for testing:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 bg-secondary-50 rounded">
              <p className="font-medium">Student</p>
              <p>student@university.edu</p>
              <p className="text-secondary-500">password123</p>
            </div>
            <div className="p-2 bg-secondary-50 rounded">
              <p className="font-medium">Faculty</p>
              <p>faculty@university.edu</p>
              <p className="text-secondary-500">password123</p>
            </div>
            <div className="p-2 bg-secondary-50 rounded">
              <p className="font-medium">Alumni</p>
              <p>alumni@university.edu</p>
              <p className="text-secondary-500">password123</p>
            </div>
            <div className="p-2 bg-secondary-50 rounded">
              <p className="font-medium">Admin</p>
              <p>admin@university.edu</p>
              <p className="text-secondary-500">password123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(LoginPage);