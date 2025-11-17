import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";

export const Navigation = () => {
  const [isDark, setIsDark] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check initial theme
    const root = window.document.documentElement;
    setIsDark(root.classList.contains("dark"));

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const toggleTheme = () => {
    const root = window.document.documentElement;
    root.classList.toggle("dark");
    setIsDark(!isDark);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            MediConnect
          </Link>

          <div className="flex items-center gap-6">
            <Link 
              to="/" 
              className={`hover:text-accent transition-colors ${isActive('/') ? 'text-accent' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/booking" 
              className={`hover:text-accent transition-colors ${isActive('/booking') ? 'text-accent' : ''}`}
            >
              Book Appointment
            </Link>
            <Link 
              to="/doctors" 
              className={`hover:text-accent transition-colors ${isActive('/doctors') ? 'text-accent' : ''}`}
            >
              Doctors
            </Link>
            <Link 
              to="/help" 
              className={`hover:text-accent transition-colors ${isActive('/help') ? 'text-accent' : ''}`}
            >
              Physician Help
            </Link>

            {user ? (
              <>
                <Link 
                  to="/dashboard" 
                  className={`hover:text-accent transition-colors ${isActive('/dashboard') ? 'text-accent' : ''}`}
                >
                  Dashboard
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="hover:bg-primary-foreground/10"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link 
                  to="/auth?mode=login" 
                  className={`hover:text-accent transition-colors ${isActive('/auth') ? 'text-accent' : ''}`}
                >
                  Login
                </Link>
                <Link to="/auth?mode=signup">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  >
                    Sign Up
                  </Button>
                </Link>
              </>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hover:bg-primary-foreground/10"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
