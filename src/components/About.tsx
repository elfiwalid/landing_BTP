import React from 'react';
import { Target, CheckCircle, Lightbulb, Users } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Précision",
      description: "Calculs rigoureux et études techniques détaillées pour garantir la sécurité de vos projets."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
      title: "Sécurité",
      description: "Respect scrupuleux des normes et réglementations en vigueur pour tous nos projets."
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-blue-600" />,
      title: "Innovation",
      description: "Utilisation des dernières technologies BIM et méthodes de modélisation 3D."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Collaboration",
      description: "Accompagnement personnalisé et communication transparente avec nos clients."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            À propos de notre bureau d'étude
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experts en wwwwwwwwwwwww depuis plus de 15 ans, nous concevons et calculons les structures de demain
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Notre expertise au service de vos projets
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              <strong>BATIMENT ET GRANDES STRUCTURES</strong> est un bureau d'étude technique spécialisé en génie civil, 
              fort d'une équipe de 10 ingénieurs expérimentés. Nous intervenons sur tous types de projets, 
              des bâtiments résidentiels aux infrastructures industrielles complexes.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Notre expertise couvre l'ensemble des matériaux structurels : béton armé, acier, bois, 
              et matériaux composites. Nous maîtrisons les calculs de résistance, les études de stabilité 
              et les analyses dynamiques pour tous types d'ouvrages.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Béton armé</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Structures acier</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Charpente bois</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">BIM/3D</span>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Équipe d'ingénieurs"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm">Années d'expérience</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="mb-4">{value.icon}</div>
              <h4 className="text-xl font-bold text-slate-800 mb-3">{value.title}</h4>
              <p className="text-slate-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;