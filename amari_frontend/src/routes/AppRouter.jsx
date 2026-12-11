import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MainLayout from '../components/layout/MainLayout';
import AdminLayout from '../components/layout/AdminLayout';

import LandingPage from '../screens/LandingPage/LandingPage';
import AboutPage from '../screens/AboutPage/AboutPage';
import ProfilePage from '../screens/ProfilePage/ProfilePage';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  return isAuthenticated ? children : <Navigate to="/auth/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  return user?.role === 'admin' ? children : <Navigate to="/" replace />;
};

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
        {/* Сторінки, для яких вже є макети */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/profile/*"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* Каталог, Новинки (?isNew=true) та Акції (?isSale=true) */}
        <Route path="/catalog" element={<div>CatalogPage</div>} />
        <Route path="/catalog/:categorySlug" element={<div>CatalogPage</div>} />
        <Route path="/product/:slug" element={<div>ProductPage</div>} />

        {/* Блог та клієнтські розділи */}
        <Route path="/blog" element={<div>BlogPage</div>} />
        <Route path="/blog/:postSlug" element={<div>BlogPostPage</div>} />
        <Route path="/wishlist" element={<div>WishlistPage</div>} />
        <Route path="/cart" element={<div>CartPage</div>} />
        <Route path="/auth/*" element={<div>AuthPage</div>} />

        {/* Оформлення замовлення */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <div>CheckoutPage</div>
            </ProtectedRoute>
          }
        />
        <Route
          path="/order/:status"
          element={
            <ProtectedRoute>
              <div>OrderResultPage</div>
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Адмін-панель */}
      <Route
        path="/admin/*"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      />

      <Route path="*" element={<div>NotFoundPage</div>} />
    </Routes>
  </BrowserRouter>
);