import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/public/LoginPage';
import HomePage from './pages/public/HomePage';
import CategoryPage from './pages/public/CategoryPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminProductFormPage from './pages/admin/AdminProductFormPage';
import AdminRoute from './components/AdminRoute';
import ProtectedRoute from './components/ProtectedRoute';
import AppShell from './layouts/AppShell';

const App = () => {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route path="/connexion" element={<LoginPage />} />
        <Route
          path="/categorie/:category"
          element={
            <ProtectedRoute>
              <CategoryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboardPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/produits"
          element={
            <AdminRoute>
              <AdminProductsPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/produits/nouveau"
          element={
            <AdminRoute>
              <AdminProductFormPage />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/produits/:id/modifier"
          element={
            <AdminRoute>
              <AdminProductFormPage />
            </AdminRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
