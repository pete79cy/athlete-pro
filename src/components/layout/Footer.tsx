import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Activity } from 'lucide-react';

const Footer = () => {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="bg-foreground/[0.03] border-t mt-auto">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-primary rounded-lg w-8 h-8 flex items-center justify-center">
                <Activity className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-foreground">AthletePro</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Track performances, compare against qualification standards, and reach your athletic goals.
            </p>
          </div>

          {isAuthenticated ? (
            <>
              <div>
                <h4 className="font-semibold text-sm mb-3">Navigation</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link></li>
                  <li><Link to="/performances" className="text-muted-foreground hover:text-foreground transition-colors">Performances</Link></li>
                  <li><Link to="/standards" className="text-muted-foreground hover:text-foreground transition-colors">Standards</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-sm mb-3">Account</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/profile" className="text-muted-foreground hover:text-foreground transition-colors">Profile</Link></li>
                </ul>
              </div>
            </>
          ) : (
            <div className="md:col-span-2">
              <h4 className="font-semibold text-sm mb-3">Get Started</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/login" className="text-muted-foreground hover:text-foreground transition-colors">Log In</Link></li>
                <li><Link to="/signup" className="text-muted-foreground hover:text-foreground transition-colors">Create Account</Link></li>
              </ul>
            </div>
          )}
        </div>

        <div className="border-t mt-8 pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AthletePro. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
