import { ReactElement, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import LoadingState from './LoadingState';
import { supabase } from '../lib/supabase';

const ProtectedRoute = ({ children }: { children: ReactElement }) => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    const check = async () => {
      const {
        data: { user }
      } = await supabase.auth.getUser();

      if (active) {
        setAuthenticated(Boolean(user));
        setLoading(false);
      }
    };

    void check();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <LoadingState label="Vérification de la session..." />;
  }

  if (!authenticated) {
    return <Navigate to="/connexion" replace />;
  }

  return children;
};

export default ProtectedRoute;
