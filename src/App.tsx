import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { ClientDashboard } from './pages/dashboard/ClientDashboard'
import { ProDashboard } from './pages/dashboard/ProDashboard'
import './App.css'
import './styles/auth.css'
import './styles/dashboard.css'

// Composant pour protéger les routes
function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole?: 'client' | 'pro' }) {
  const { user, isAuthenticated } = useAuth()
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to="/dashboard" replace />
  }
  
  return <>{children}</>
}

// Layout pour les pages publiques (avec header/footer)
function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}

// Layout pour les pages d'auth (sans header/footer)
function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

// Layout pour les dashboards (sans header/footer - sidebar intégrée)
function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      {/* Routes publiques */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      
      {/* Routes d'authentification */}
      <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
      <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
      
      {/* Routes dashboard protégées */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardLayout>
              {user?.role === 'pro' ? <ProDashboard /> : <ClientDashboard />}
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/dashboard/client" 
        element={
          <ProtectedRoute allowedRole="client">
            <DashboardLayout>
              <ClientDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/dashboard/pro" 
        element={
          <ProtectedRoute allowedRole="pro">
            <DashboardLayout>
              <ProDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } 
      />
      
      {/* Redirection par défaut */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}

export default App
