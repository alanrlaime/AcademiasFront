import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../contexts/supabaseClient';

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) {
    return <div className="loading-container">Cargando...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>EduLuzGlobal</h1>
        <button onClick={handleLogout} className="logout-btn">
          Cerrar Sesión
        </button>
      </div>
      
      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>¡Bienvenido, {profile?.full_name || user?.email}!</h2>
          <p>Has iniciado sesión correctamente con Supabase.</p>
          <div className="user-info">
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Usuario ID:</strong> {user?.id}</p>
            <p><strong>Último inicio:</strong> {new Date(user?.last_sign_in_at).toLocaleString()}</p>
          </div>
        </div>
        
        <div className="info-cards">
          <div className="card">
            <h3>Información de Sesión</h3>
            <p>Estás autenticado con Supabase Auth</p>
            <div className="session-status">
              <span className="status-badge active">Activo</span>
            </div>
          </div>
          <div className="card">
            <h3>Estadísticas</h3>
            <p>Visualiza tus estadísticas y progreso.</p>
            <button className="card-btn">Ver más</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;