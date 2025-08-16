import React from 'react';
import { Building2, Mail, Phone, MapPin, Facebook, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const services = [
    "Études techniques de bâtiments",
    "Calculs de structures",
    "Expertise et diagnostics",
    "Assistance MOA",
    "Modélisation BIM"
  ];

  const quickLinks = [
    { name: "À propos", href: "#" },
    { name: "Nos services", href: "#" },
    { name: "Réalisations", href: "#" },
    { name: "Actualités", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Devis gratuit", href: "#" }
  ];

  const legalLinks = [
    { name: "Mentions légales", href: "#" },
    { name: "Politique de confidentialité", href: "#" },
    { name: "CGV", href: "#" },
    { name: "Plan du site", href: "#" }
  ];

  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <Building2 className="h-8 w-8 text-blue-400" />
              <div>
                <h3 className="text-xl font-bold">BATIMENT ET</h3>
                <h4 className="text-sm font-semibold text-blue-400">GRANDES STRUCTURES</h4>
              </div>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Bureau d'étude technique spécialisé en génie civil. 
              Plus de 15 ans d'expertise au service de vos projets de construction.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">123 Avenue de l'Ingénierie, 69000 Lyon</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">+33 4 78 90 12 34</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">contact@bgs-ingenierie.fr</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Nos Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Navigation</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-lg font-bold mb-6">Suivez-nous</h3>
            <p className="text-slate-300 text-sm mb-4">
              Restez informé de nos dernières actualités et innovations
            </p>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-700 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            
            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-3">Newsletter technique</h4>
              <div className="flex flex-col space-y-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications & Partnerships */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="text-center mb-8">
            <h4 className="text-lg font-semibold mb-4">Certifications & Partenariats</h4>
            <div className="flex flex-wrap justify-center items-center space-x-8 text-slate-400">
              <div className="text-sm">Qualibat RGE</div>
              <div className="text-sm">|</div>
              <div className="text-sm">Bureau Veritas</div>
              <div className="text-sm">|</div>
              <div className="text-sm">Ordre des Ingénieurs</div>
              <div className="text-sm">|</div>
              <div className="text-sm">FFB</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 BATIMENT ET GRANDES STRUCTURES. Tous droits réservés.
            </div>
            <div className="flex flex-wrap space-x-6">
              {legalLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-700 text-center">
            <p className="text-slate-500 text-xs">
              SIRET: 123 456 789 00012 | RCS Lyon B 123 456 789 | 
              Assurance professionnelle: Allianz Police n°123456789
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;