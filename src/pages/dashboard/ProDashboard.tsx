import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Package, DollarSign, Users, Plus, X, 
  Settings, LogOut, ChevronRight, Image as ImageIcon 
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
  status: 'active' | 'draft';
}

export function ProDashboard() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Formulaire nouveau produit
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'pampilles',
    stock: '1',
    images: [] as string[]
  });

  const categories = [
    { id: 'pampilles', name: 'Pampilles' },
    { id: 'boucles', name: 'Boucles d\'oreilles' },
    { id: 'colliers', name: 'Colliers' },
    { id: 'bracelets', name: 'Bracelets' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulation ajout produit (à remplacer par appel Supabase)
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      stock: parseInt(newProduct.stock),
      images: newProduct.images.length > 0 ? newProduct.images : ['/placeholder-product.png'],
      status: 'active'
    };

    setProducts([product, ...products]);
    setNewProduct({ name: '', description: '', price: '', category: 'pampilles', stock: '1', images: [] });
    setShowForm(false);
    setLoading(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setNewProduct({ ...newProduct, images: [...newProduct.images, imageUrl] });
    }
  };

  const removeImage = (index: number) => {
    setNewProduct({
      ...newProduct,
      images: newProduct.images.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="dashboard-page pro">
      <div className="dashboard-sidebar">
        <div className="dashboard-profile">
          <div className="dashboard-avatar pro">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="dashboard-profile-info">
            <h3>{user?.firstName} {user?.lastName}</h3>
            <span className="dashboard-role">Artisan</span>
            {user?.companyName && (
              <span className="dashboard-company">{user.companyName}</span>
            )}
          </div>
        </div>

        <nav className="dashboard-nav">
          <button className="dashboard-nav-item active">
            <Package size={20} />
            <span>Mes produits</span>
            {products.length > 0 && <span className="dashboard-badge">{products.length}</span>}
            <ChevronRight size={16} className="dashboard-nav-arrow" />
          </button>
          <button className="dashboard-nav-item">
            <DollarSign size={20} />
            <span>Ventes</span>
            <ChevronRight size={16} className="dashboard-nav-arrow" />
          </button>
          <button className="dashboard-nav-item">
            <Users size={20} />
            <span>Clients</span>
            <ChevronRight size={16} className="dashboard-nav-arrow" />
          </button>
          <button className="dashboard-nav-item">
            <Settings size={20} />
            <span>Paramètres</span>
            <ChevronRight size={16} className="dashboard-nav-arrow" />
          </button>
        </nav>

        <button className="dashboard-logout" onClick={logout}>
          <LogOut size={20} />
          <span>Déconnexion</span>
        </button>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <div>
            <h1>Bonjour {user?.firstName} ! 👋</h1>
            <p className="dashboard-welcome">Gérez vos bijoux artisanaux</p>
          </div>
          <button 
            className="dashboard-add-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? 'Annuler' : 'Ajouter un produit'}
          </button>
        </div>

        {/* Formulaire Ajout Produit */}
        {showForm && (
          <div className="dashboard-form-section">
            <h2>Nouveau produit</h2>
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-row">
                <div className="form-field">
                  <label>Nom du bijou *</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="Ex: Pampille Luna"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Catégorie *</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label>Description *</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Décrivez votre création..."
                  rows={3}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label>Prix (€) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="24.90"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Stock *</label>
                  <input
                    type="number"
                    min="0"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Photos</label>
                <div className="image-upload-container">
                  {newProduct.images.map((img, index) => (
                    <div key={index} className="image-preview">
                      <img src={img} alt={`Preview ${index + 1}`} />
                      <button 
                        type="button" 
                        className="remove-image"
                        onClick={() => removeImage(index)}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                  <label className="image-upload-btn">
                    <ImageIcon size={24} />
                    <span>Ajouter photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      hidden
                    />
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Annuler
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Création...' : 'Créer le produit'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Liste des produits */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Mes produits ({products.length})</h2>
          </div>
          
          {products.length === 0 ? (
            <div className="empty-state">
              <Package size={48} />
              <p>Aucun produit pour l'instant</p>
              <span>Cliquez sur "Ajouter un produit" pour commencer</span>
            </div>
          ) : (
            <div className="dashboard-products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card-real">
                  <div className="product-image-container">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="product-image"
                    />
                    <span className={`product-status ${product.status}`}>
                      {product.status === 'active' ? 'En ligne' : 'Brouillon'}
                    </span>
                  </div>
                  <div className="product-info-real">
                    <span className="product-category">
                      {categories.find(c => c.id === product.category)?.name}
                    </span>
                    <h4>{product.name}</h4>
                    <p className="product-desc">{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price-real">{product.price.toFixed(2)} €</span>
                      <span className="product-stock">Stock: {product.stock}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
