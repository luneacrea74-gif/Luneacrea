import { ArrowRight, Sparkles, Star, Heart, Truck, Shield, Package, Quote, CheckCircle, Clock, Palette, Camera, ChevronRight, Gift } from 'lucide-react';

const featuredProducts = [
  { id: 1, name: 'Pampille Luna', price: 24.90, image: '/images/pampille-1.jpg', tag: 'Best-seller' },
  { id: 2, name: 'Pampille Étoile', price: 19.90, image: '/images/pampille-2.jpg', tag: 'Nouveau' },
  { id: 3, name: 'Pampille Rosée', price: 29.90, image: '/images/pampille-3.jpg', tag: 'Coup de cœur' },
  { id: 4, name: 'Pampille Dorée', price: 34.90, image: '/images/pampille-4.jpg', tag: null },
  { id: 5, name: 'Pampille Nuit', price: 27.90, image: '/images/pampille-5.jpg', tag: 'Exclusif' },
  { id: 6, name: 'Pampille Aurore', price: 22.90, image: '/images/pampille-6.jpg', tag: null },
  { id: 7, name: 'Pampille Cristal', price: 31.90, image: '/images/pampille-7.jpg', tag: 'Nouveau' },
  { id: 8, name: 'Pampille Douceur', price: 25.90, image: '/images/pampille-8.jpg', tag: null },
];

const newArrivals = [
  { id: 101, name: 'Boucles Luna', price: 32.90, tag: 'Nouveau' },
  { id: 102, name: 'Collier Étoile', price: 45.90, tag: 'Édition limitée' },
  { id: 103, name: 'Bracelet Rosée', price: 28.90, tag: 'Nouveau' },
  { id: 104, name: 'Bague Cristal', price: 38.90, tag: 'Nouveau' },
];

const categories = [
  { name: 'Pampilles', image: '/images/cat-pampilles.jpg', count: 24 },
  { name: 'Boucles d\'oreilles', image: '/images/cat-boucles.jpg', count: 18 },
  { name: 'Colliers', image: '/images/cat-colliers.jpg', count: 12 },
  { name: 'Bracelets', image: '/images/cat-bracelets.jpg', count: 15 },
];

const testimonials = [
  { id: 1, name: 'Marie L.', text: 'Des bijoux magnifiques et de qualité exceptionnelle. Je recommande !', rating: 5 },
  { id: 2, name: 'Sophie D.', text: 'Service client impeccable, livraison rapide et emballage soigné.', rating: 5 },
  { id: 3, name: 'Emma R.', text: 'Mes pampilles préférées, j\'en ai acheté 3 paires différentes !', rating: 5 },
];

const processSteps = [
  { icon: Palette, title: 'Conception', desc: 'Design unique et original' },
  { icon: CheckCircle, title: 'Sélection', desc: 'Matériaux de qualité premium' },
  { icon: Clock, title: 'Fabrication', desc: 'Fait main avec patience' },
  { icon: Gift, title: 'Expédition', desc: 'Emballage cadeau inclus' },
];

const collections = [
  { name: 'Collection Lune', desc: 'Élégance et finesse', color: '#E8A88B' },
  { name: 'Collection Étoile', desc: 'Brillance et légèreté', color: '#C98B75' },
  { name: 'Collection Nature', desc: 'Inspirée de la nature', color: '#A8B88B' },
  { name: 'Collection Or', desc: 'Luxe et raffinement', color: '#D4A574' },
];

export function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-blob blob-1"></div>
          <div className="hero-blob blob-2"></div>
          <div className="hero-blob blob-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Bijoux artisanaux fait main</span>
          </div>
          <h1 className="hero-title">
            Découvrez nos <span className="highlight">pampilles</span> uniques
          </h1>
          <p className="hero-subtitle">
            Des créations élégantes et raffinées pour sublimer votre style. 
            Chaque pièce est fabriquée à la main avec soin et passion.
          </p>
          <div className="hero-buttons">
            <a href="/pampilles" className="btn btn-primary">
              Découvrir la collection
              <ArrowRight size={18} />
            </a>
            <a href="/nouveautes" className="btn btn-secondary">
              Nouveautés
            </a>
          </div>
          <div className="hero-trust">
            <p>Bijoux artisanaux faits main avec amour ❤️</p>
          </div>

          <div className="hero-auth-cta">
            <p>Rejoignez la communauté Lunea Créa</p>
            <div className="hero-auth-buttons">
              <a href="/login" className="btn btn-auth-login">
                Connexion
              </a>
              <a href="/register" className="btn btn-auth-register">
                Inscription
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="feature-item">
          <Truck size={28} />
          <span>Livraison gratuite dès 50€</span>
        </div>
        <div className="feature-item">
          <Shield size={28} />
          <span>Paiement sécurisé</span>
        </div>
        <div className="feature-item">
          <Package size={28} />
          <span>Emballage cadeau offert</span>
        </div>
        <div className="feature-item">
          <Heart size={28} />
          <span>Fait main avec amour</span>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="section-header centered">
          <h2 className="section-title">Notre savoir-faire</h2>
          <p className="section-subtitle">De l'idée à votre bijou, découvrez notre processus artisanal</p>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <div key={index} className="process-card">
              <div className="process-icon">
                <step.icon size={32} />
              </div>
              <div className="process-step">{String(index + 1).padStart(2, '0')}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Collections Banner */}
      <section className="collections-section">
        <h2 className="section-title">Nos collections</h2>
        <div className="collections-grid">
          {collections.map((col, index) => (
            <div key={index} className="collection-card" style={{'--col-color': col.color} as React.CSSProperties}>
              <div className="collection-visual">
                <div className="collection-circle" />
              </div>
              <h3>{col.name}</h3>
              <p>{col.desc}</p>
              <a href={`/collection/${col.name.toLowerCase().replace(' ', '-')}`} className="collection-link">
                Découvrir <ChevronRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <h2 className="section-title">Nos catégories</h2>
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <a key={index} href={`/${cat.name.toLowerCase()}`} className="category-card">
              <div className="category-image">
                <div className="category-placeholder">{cat.name[0]}</div>
              </div>
              <div className="category-info">
                <h3>{cat.name}</h3>
                <span>{cat.count} produits</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="products-section new-arrivals-section">
        <div className="section-header">
          <h2 className="section-title">Nouveautés</h2>
          <a href="/nouveautes" className="view-all">
            Voir tout <ArrowRight size={16} />
          </a>
        </div>
        <div className="products-grid">
          {newArrivals.map((product) => (
            <div key={product.id} className="product-card">
              {product.tag && <span className="product-tag">{product.tag}</span>}
              <button className="wishlist-btn" aria-label="Ajouter aux favoris">
                <Heart size={18} />
              </button>
              <div className="product-image new-arrival-img">
                <div className="product-placeholder">
                  <Sparkles size={40} />
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price.toFixed(2)} €</p>
                <button className="btn btn-add">Ajouter au panier</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section">
        <div className="section-header">
          <h2 className="section-title">Nos best-sellers</h2>
          <a href="/pampilles" className="view-all">
            Voir tout <ArrowRight size={16} />
          </a>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              {product.tag && <span className="product-tag">{product.tag}</span>}
              <button className="wishlist-btn" aria-label="Ajouter aux favoris">
                <Heart size={18} />
              </button>
              <div className="product-image">
                <div className="product-placeholder">
                  <Star size={40} />
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price.toFixed(2)} €</p>
                <button className="btn btn-add">Ajouter au panier</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Banner */}
      <section className="about-banner">
        <div className="about-content">
          <h2>L'artisanat à votre portée</h2>
          <p>
            Chez Lunea Créa, chaque bijou est une œuvre unique créée avec passion. 
            Nos pampilles sont fabriquées à la main dans notre atelier, 
            avec des matériaux de qualité choisis avec soin.
          </p>
          <a href="/a-propos" className="btn btn-outline">
            En savoir plus
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <h2 className="section-title">Ce que disent nos clientes</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#E8A88B" color="#E8A88B" />
                ))}
              </div>
              <Quote size={24} className="testimonial-quote-icon" />
              <p className="testimonial-text">"{testimonial.text}"</p>
              <p className="testimonial-author">- {testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="instagram-section">
        <div className="instagram-header">
          <Camera size={24} />
          <h3>@luneacrea</h3>
          <p>Suivez-nous sur Instagram</p>
        </div>
        <div className="instagram-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <a key={item} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item">
              <div className="instagram-placeholder">
                <Camera size={32} />
              </div>
              <div className="instagram-overlay">
                <Heart size={20} />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Rejoignez l'univers Lunea</h2>
          <p>Inscrivez-vous pour recevoir nos offres exclusives et nos nouveautés</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Votre adresse email" 
              className="newsletter-input"
            />
            <button type="submit" className="btn btn-primary">
              S'inscrire
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
