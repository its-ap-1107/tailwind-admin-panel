import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginRoutes from './pages/login';
import AdminRoutes from './pages/admin';
import PageNotFound from './pages/notFound/PageNotFound';
import { UsersProvider } from './context/UsersContext';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <UsersProvider>
      <ToastContainer />

      <Routes>
       
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login/*" element={<LoginRoutes />} />

        
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <AdminRoutes />
            </ProtectedRoute>
          }
        />

        
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </UsersProvider>
  );
}

export default App;
