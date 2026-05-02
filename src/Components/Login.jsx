import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [fullName, setFullName] = useState('');
  
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      let result;
      
      if (isRegistering) {
        // Registro de nuevo usuario
        result = await signUp(email, password, { full_name: fullName });
        
        if (result.error) {
          throw new Error(result.error);
        }
        
        // Mostrar mensaje de confirmación
        setError('');
        alert('¡Registro exitoso! Por favor verifica tu correo electrónico.');
        setIsRegistering(false);
        setFullName('');
      } else {
        // Inicio de sesión
        result = await signIn(email, password);
        
        if (result.error) {
          throw new Error(result.error);
        }
        
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setFullName('');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>{isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
          <p>{isRegistering ? 'Regístrate para comenzar' : 'Bienvenido de vuelta'}</p>
        </div>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <div className="form-group">
              <label htmlFor="fullName">Nombre Completo</label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Tu nombre completo"
              />
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••"
              minLength={6}
            />
          </div>
          
          <button type="submit" disabled={isLoading}>
            {isLoading 
              ? (isRegistering ? 'Creando cuenta...' : 'Iniciando sesión...') 
              : (isRegistering ? 'Registrarse' : 'Iniciar Sesión')
            }
          </button>
        </form>
        
        <div className="toggle-mode">
          {isRegistering ? (
            <p>
              ¿Ya tienes una cuenta?{' '}
              <button onClick={toggleMode} className="link-button">
                Inicia Sesión
              </button>
            </p>
          ) : (
            <p>
              ¿No tienes una cuenta?{' '}
              <button onClick={toggleMode} className="link-button">
                Regístrate
              </button>
            </p>
          )}
        </div>
        
        {!isRegistering && (
          <div className="forgot-password-link">
            <a href="#">¿Olvidaste tu contraseña?</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;