import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-secondary-50 flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="mb-6 flex justify-center">
          <div className="bg-primary-600 text-white h-16 w-16 rounded-md flex items-center justify-center font-bold text-3xl">
            404
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2">Page not found</h1>
        <p className="text-secondary-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="inline-flex items-center btn btn-primary">
          <ArrowLeft size={16} className="mr-2" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default React.memo(NotFoundPage);