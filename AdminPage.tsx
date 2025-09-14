import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useProperty } from '../context/PropertyContext';
import AdminDashboard from '../components/AdminDashboard';

const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const { properties, updateProperties } = useProperty();

  // Vérifier si l'utilisateur est admin (pour la démo, on permet l'accès)
  const isAdmin = user?.role === 'admin' || true; // Temporaire pour la démo

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Accès refusé</h1>
          <p className="text-gray-400">Vous n'avez pas les permissions pour accéder à cette page.</p>
        </div>
      </div>
    );
  }

  return (
    <AdminDashboard 
      properties={properties} 
      onUpdateProperties={updateProperties} 
    />
  );
};

export default AdminPage;