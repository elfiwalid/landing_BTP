import React from 'react';
import { Building, Calculator, Search, Users, Cuboid as Cube, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Building className="h-12 w-12 text-blue-600" />,
      title: "Études techniques de bâtiments",
      description: "Conception et dimensionnement de structures pour bâtiments résidentiels, commerciaux et industriels.",
      features: ["Plans de coffrage", "Notes de calculs", "Métrés et quantitatifs", "Suivi de chantier"]
    },
    {
      icon: <Calculator className="h-12 w-12 text-blue-600" />,
      title: "Calculs de structures",
      description: "Calculs de résistance et stabilité pour tous types de structures et matériaux.",
      features: ["Analyse statique", "Calculs dynamiques", "Vérifications aux ELU/ELS", "Modélisation numérique"]
    },
    {
      icon: <Search className="h-12 w-12 text-blue-600" />,
      title: "Expertise technique et diagnostics",
      description: "Évaluations et diagnostics structurels pour bâtiments existants et ouvrages d'art.",
      features: ["Diagnostics structurels", "Pathologies du béton", "Renforcement d'ouvrages", "Rapports d'expertise"]
    },
    {
      icon: <Users className="h-12 w-12 text-blue-600" />,
      title: "Assistance à maîtrise d'ouvrage",
      description: "Accompagnement des maîtres d'ouvrage dans leurs projets de construction.",
      features: ["Études de faisabilité", "Cahiers des charges", "Contrôle qualité", "Coordination technique"]
    },
    {
      icon: <Cube className="h-12 w-12 text-blue-600" />,
      title: "BIM / Modélisation 3D",
      description: "Modélisation numérique et maquettes BIM pour une meilleure collaboration projet.",
      features: ["Modèles 3D détaillés", "Maquettes BIM", "Plans 2D automatisés", "Clash detection"]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Une gamme complète de services d'ingénierie pour tous vos projets de construction
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {services.slice(0, 4).map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {service.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-slate-500">
                        <ArrowRight className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BIM Service - Featured */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="mb-6">
                <Cube className="h-16 w-16 text-blue-200" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {services[4].title}
              </h3>
              <p className="text-blue-100 mb-6 leading-relaxed text-lg">
                {services[4].description}
              </p>
              <ul className="space-y-3 mb-8">
                {services[4].features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-blue-100">
                    <ArrowRight className="h-5 w-5 text-blue-300 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200">
                En savoir plus
              </button>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3862364/pexels-photo-3862364.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modélisation BIM"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            Besoin d'une étude technique pour votre projet ?
          </h3>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 inline-flex items-center">
            Demander un devis gratuit
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;