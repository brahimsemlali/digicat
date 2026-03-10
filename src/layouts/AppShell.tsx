import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { isAdminUser } from '../lib/auth';

const AppShell = () => {
  const [admin, setAdmin] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const refresh = async () => {
      const {
        data: { user }
      } = await supabase.auth.getUser();
      const loggedIn = Boolean(user);
      const ok = await isAdminUser();
      if (active) {
        setAuthenticated(loggedIn);
        setAdmin(ok);
      }
    };

    void refresh();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(() => {
      void refresh();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthenticated(false);
    setAdmin(false);
    navigate('/connexion');
  };

  return (
    <div className="app-shell">
      <header className="header">
        <Link className="brand" to="/">
          Carrelage Stock
        </Link>
        <nav className="nav">
          {authenticated ? <NavLink to="/">Accueil</NavLink> : null}
          {!authenticated ? <NavLink to="/connexion">Connexion</NavLink> : null}
          {admin ? <NavLink to="/admin">Tableau de bord</NavLink> : null}
          {authenticated ? (
            <button className="button secondary" type="button" onClick={() => void handleLogout()}>
              Déconnexion
            </button>
          ) : null}
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
};

export default AppShell;
