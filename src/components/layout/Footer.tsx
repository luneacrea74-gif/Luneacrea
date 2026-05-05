import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <img src="/logo.svg" alt="Lunea Créa" className="footer-logo" />
          <p className="footer-description">
            Bijoux artisanaux fait main avec amour. Découvrez nos pampilles uniques et élégantes.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Liens rapides</h4>
          <ul>
            <li><a href="/">Accueil</a></li>
            <li><a href="/pampilles">Nos Pampilles</a></li>
            <li><a href="/nouveautes">Nouveautés</a></li>
            <li><a href="/promotions">Promotions</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Informations</h4>
          <ul>
            <li><a href="/a-propos">À propos</a></li>
            <li><a href="/livraison">Livraison</a></li>
            <li><a href="/cgv">CGV</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul className="contact-list">
            <li><Mail size={16} /> Luneacrea74@gmail.com</li>
            <li><Phone size={16} /> +33 6 XX XX XX XX</li>
            <li><MapPin size={16} /> France</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Lunea Créa - Tous droits réservés</p>
      </div>
    </footer>
  );
}
