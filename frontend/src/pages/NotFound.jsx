import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
    <div className="text-center max-w-md">
      <div className="text-9xl font-black text-gray-100 font-heading leading-none mb-6">404</div>
      <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-200">
        <Search size={32} className="text-white" />
      </div>
      <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT mb-3">Page Not Found</h1>
      <p className="text-gray-500 mb-8">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-4 justify-center">
        <button onClick={() => window.history.back()} className="flex items-center gap-2 btn-outline text-sm py-2.5">
          <ArrowLeft size={15} /> Go Back
        </button>
        <Link to="/" className="flex items-center gap-2 btn-primary text-sm py-2.5">
          <Home size={15} /> Home
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
