import { useAuth } from '../../context/AuthContext';
import { 
  ShoppingBag, Heart, MapPin, User, Package, 
  CreditCard, Settings, LogOut, ChevronRight, Star 
} from 'lucide-react';

export function ClientDashboard() {
  const { user, logout } = useAuth();

  const menuItems = [
    { icon: ShoppingBag, label: 'Mes commandes', count: 3 },
    { icon: Heart, label: 'Mes favoris', count: 12 },
    { icon: MapPin, label: 'Mes adresses', count: 2 },
    { icon: CreditCard, label: 'Moyens de paiement', count: 1 },
    { icon: User, label: 'Informations personnelles' },
    { icon: Settings, label: 'Paramètres' },
  ];

  const recentOrders = [
    { id: '#12345', date: '2 janvier 2026', status: 'Livrée', total: 67.80 },
    { id: '#12346', date: '15 janvier 2026', status: 'En cours', total: 124.50 },
    { id: '#12347', date: '28 janvier 2026', status: 'Expédiée', total: 89.90 },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-sidebar">
        <div className="dashboard-profile">
          <div className="dashboard-avatar">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="dashboard-profile-info">
            <h3>{user?.firstName} {user?.lastName}</h3>
            <span className="dashboard-role">Client</span>
          </div>
        </div>

        <nav className="dashboard-nav">
          {menuItems.map((item, index) => (
            <button key={index} className="dashboard-nav-item">
              <item.icon size={20} />
              <span>{item.label}</span>
              {item.count && <span className="dashboard-badge">{item.count}</span>}
              <ChevronRight size={16} className="dashboard-nav-arrow" />
            </button>
          ))}
        </nav>

        <button className="dashboard-logout" onClick={logout}>
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>

      <div className="dashboard-content">
        <h1>Bonjour {user?.firstName} ! 👋</h1>
        <p className="dashboard-welcome">Voici votre espace client</p>

        <div className="dashboard-stats">
          <div className="dashboard-stat-card">
            <Package size={32} />
            <div>
              <span className="stat-value">12</span>
              <span className="stat-label">Commandes</span>
            </div>
          </div>
          <div className="dashboard-stat-card">
            <Heart size={32} />
            <div>
              <span className="stat-value">24</span>
              <span className="stat-label">Favoris</span>
            </div>
          </div>
          <div className="dashboard-stat-card">
            <Star size={32} />
            <div>
              <span className="stat-value">5</span>
              <span className="stat-label">Avis laissés</span>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Commandes récentes</h2>
          <div className="dashboard-orders">
            {recentOrders.map((order) => (
              <div key={order.id} className="dashboard-order-card">
                <div className="order-info">
                  <span className="order-id">{order.id}</span>
                  <span className="order-date">{order.date}</span>
                </div>
                <div className="order-status">
                  <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-total">
                  {order.total.toFixed(2)} €
                </div>
                <button className="order-details-btn">
                  Détails <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Recommandé pour vous</h2>
          <div className="dashboard-recommendations">
            <p>Découvrez nos nouveautés adaptées à vos goûts !</p>
            <button className="btn btn-primary">
              Voir les recommandations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
