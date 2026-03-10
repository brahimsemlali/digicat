import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '../../lib/supabase';
import { isAdminUser } from '../../lib/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      const {
        data: { user }
      } = await supabase.auth.getUser();

      if (!active || !user) {
        return;
      }

      const admin = await isAdminUser();
      navigate(admin ? '/admin' : '/');
    };

    void checkSession();

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        throw error;
      }

      const admin = await isAdminUser();

      toast.success('Connexion réussie');
      navigate(admin ? '/admin' : '/');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erreur de connexion';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-container">
      <h1>Connexion</h1>
      <p>Connectez-vous pour accéder aux offres. Les administrateurs ont un accès au tableau de bord.</p>
      <form className="card form" onSubmit={handleSubmit}>
        <label htmlFor="email">Adresse e-mail</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
          placeholder="admin@exemple.com"
        />

        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          autoComplete="current-password"
          minLength={6}
          placeholder="••••••••"
        />

        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Connexion en cours...' : 'Connexion'}
        </button>
      </form>
    </section>
  );
};

export default LoginPage;
