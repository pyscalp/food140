import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold mb-4">
              <UtensilsCrossed className="w-8 h-8 text-brand-primary" />
              <span>Seblak Vera</span>
            </Link>
            <p className="text-slate-300">
              Menyajikan seblak otentik dengan cita rasa pedas yang menggugah selera.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Navigasi</h3>
            <ul className="space-y-2">
              <li><Link to="/tentang" className="hover:text-brand-primary transition-colors">Tentang Kami</Link></li>
              <li><Link to="/menu" className="hover:text-brand-primary transition-colors">Menu</Link></li>
              <li><Link to="/galeri" className="hover:text-brand-primary transition-colors">Galeri</Link></li>
              <li><Link to="/kontak" className="hover:text-brand-primary transition-colors">Kontak</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 text-brand-primary flex-shrink-0" />
                <span>Jl. Kenangan No. 123, Bandung, Jawa Barat</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-primary" />
                <a href="tel:+6281234567890" className="hover:text-brand-primary transition-colors">+62 812-3456-7890</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-primary" />
                <a href="mailto:info@seblakvera.com" className="hover:text-brand-primary transition-colors">info@seblakvera.com</a>
              </li>
            </ul>
          </div>
          
          {/* Social Media Placeholder */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ikuti Kami</h3>
            <p className="text-slate-300">Temukan kami di media sosial untuk update terbaru!</p>
            {/* Add social icons here if needed */}
          </div>

        </div>
        <div className="mt-12 pt-8 border-t border-slate-700 text-center text-slate-400">
          <p>&copy; {currentYear} Warung Seblak Vera. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;