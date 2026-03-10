import { ReactElement, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { isAdminUser } from '../lib/auth';
import LoadingState from './LoadingState';

const AdminRoute = ({ children }: { children: ReactElement }) => {
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    let active = true;

    const check = async () => {
      try {
        const ok = await isAdminUser();
        if (active) {
          setAllowed(ok);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void check();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <LoadingState label="Vérification des accès..." />;
  }

  if (!allowed) {
    return <Navigate to="/connexion" replace />;
  }

  return children;
};

export default AdminRoute;
