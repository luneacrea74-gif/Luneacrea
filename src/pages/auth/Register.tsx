import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Sparkles, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { RegisterData, UserRole } from '../../types/auth';

export function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole>('client');
  const [data, setData] = useState<RegisterData>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'client',
    companyName: '',
    siret: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await register({ ...data, role });
      navigate('/dashboard');
    } catch (err) {
      setError('Une erreur est survenue lors de l\'inscription');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelect = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="auth-blob blob-1"></div>
        <div className="auth-blob blob-2"></div>
        <div className="auth-blob blob-3"></div>
      </div>

      <div className="auth-container">
        <Link to="/" className="auth-logo">
          <img src="/logo.svg" alt="Lunea Créa" />
        </Link>

        <div className="auth-card">
          {step === 1 ? (
            <>
              <div className="auth-header">
                <div className="auth-badge">
                  <Sparkles size={16} />
                  <span>Bienvenue !</span>
                </div>
                <h1>Créer un compte</h1>
                <p>Choisissez votre profil pour commencer</p>
              </div>

              <div className="auth-role-selection">
                <button
                  className={`auth-role-card ${role === 'client' ? 'active' : ''}`}
                  onClick={() => handleRoleSelect('client')}
                >
                  <div className="auth-role-icon client">
                    <User size={32} />
                  </div>
                  <h3>Je suis client</h3>
                  <p>Je souhaite acheter des bijoux</p>
                  <ArrowRight size={20} className="auth-role-arrow" />
                </button>

                <button
                  className={`auth-role-card ${role === 'pro' ? 'active' : ''}`}
                  onClick={() => handleRoleSelect('pro')}
                >
                  <div className="auth-role-icon pro">
                    <Briefcase size={32} />
                  </div>
                  <h3>Je suis artisan</h3>
                  <p>Je souhaite vendre mes créations</p>
                  <ArrowRight size={20} className="auth-role-arrow" />
                </button>
              </div>

              <div className="auth-footer">
                <p>
                  Déjà un compte ?{' '}
                  <Link to="/login" className="auth-link">
                    Se connecter
                  </Link>
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="auth-header">
                <div className="auth-badge">
                  <Sparkles size={16} />
                  <span>Étape 2/2</span>
                </div>
                <h1>{role === 'client' ? 'Espace Client' : 'Espace Artisan'}</h1>
                <p>Complétez vos informations</p>
              </div>

              {error && <div className="auth-error">{error}</div>}

              <form onSubmit={handleSubmit} className="auth-form">
                <div className="auth-row">
                  <div className="auth-field">
                    <label htmlFor="firstName">Prénom</label>
                    <div className="auth-input-wrapper">
                      <User size={20} className="auth-input-icon" />
                      <input
                        type="text"
                        id="firstName"
                        value={data.firstName}
                        onChange={(e) => setData({ ...data, firstName: e.target.value })}
                        placeholder="Marie"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="lastName">Nom</label>
                    <div className="auth-input-wrapper">
                      <User size={20} className="auth-input-icon" />
                      <input
                        type="text"
                        id="lastName"
                        value={data.lastName}
                        onChange={(e) => setData({ ...data, lastName: e.target.value })}
                        placeholder="Dupont"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="email">Email</label>
                  <div className="auth-input-wrapper">
                    <Mail size={20} className="auth-input-icon" />
                    <input
                      type="email"
                      id="email"
                      value={data.email}
                      onChange={(e) => setData({ ...data, email: e.target.value })}
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                {role === 'pro' && (
                  <>
                    <div className="auth-field">
                      <label htmlFor="companyName">Nom de l'entreprise</label>
                      <div className="auth-input-wrapper">
                        <Briefcase size={20} className="auth-input-icon" />
                        <input
                          type="text"
                          id="companyName"
                          value={data.companyName}
                          onChange={(e) => setData({ ...data, companyName: e.target.value })}
                          placeholder="Lunea Créa"
                          required
                        />
                      </div>
                    </div>

                    <div className="auth-field">
                      <label htmlFor="siret">SIRET</label>
                      <div className="auth-input-wrapper">
                        <Briefcase size={20} className="auth-input-icon" />
                        <input
                          type="text"
                          id="siret"
                          value={data.siret}
                          onChange={(e) => setData({ ...data, siret: e.target.value })}
                          placeholder="123 456 789 00012"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="auth-field">
                  <label htmlFor="password">Mot de passe</label>
                  <div className="auth-input-wrapper">
                    <Lock size={20} className="auth-input-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      value={data.password}
                      onChange={(e) => setData({ ...data, password: e.target.value })}
                      placeholder="••••••••"
                      required
                      minLength={8}
                    />
                    <button
                      type="button"
                      className="auth-toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  <span className="auth-hint">8 caractères minimum</span>
                </div>

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={isLoading}
                >
                  {isLoading ? 'Création...' : 'Créer mon compte'}
                  {!isLoading && <ArrowRight size={20} />}
                </button>
              </form>

              <button
                className="auth-back"
                onClick={() => setStep(1)}
              >
                ← Retour
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
