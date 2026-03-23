import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SignupForm from '@/components/forms/SignupForm';
import { useAuth } from '@/contexts/AuthContext';

const SignupPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      <div className="container mx-auto py-12 px-4 flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <SignupForm />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
