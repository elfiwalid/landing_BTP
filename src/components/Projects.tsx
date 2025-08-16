import React from 'react';
import { Calendar, MapPin, ArrowRight, Building, Grid as Bridge, Factory } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "Résidence Les Jardins de l'Avenir",
      category: "Bâtiment résidentiel",
      location: "Lyon, France",
      date: "2023",
      description: "Immeuble de 8 étages en béton armé avec parkings souterrains. Calculs de structures complexes avec prise en compte des contraintes sismiques.",
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Building className="h-6 w-6" />,
      details: ["120 logements", "3 niveaux de parkings", "Structure béton armé", "Certifié RT2012"]
    },
    {
      id: 2,
      title: "Pont de la Vallée Bleue",
      category: "Ouvrage d'art",
      location: "Grenoble, France",
      date: "2022",
      description: "Pont à poutres précontraintes de 85m de portée. Études dynamiques et calculs de précontrainte selon l'Eurocode 2.",
      image: "https://images.pexels.com/photos/1619842/pexels-photo-1619842.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Bridge className="h-6 w-6" />,
      details: ["Portée de 85m", "Structure précontrainte", "Calculs dynamiques", "Études de fatigue"]
    },
    {
      id: 3,
      title: "Centre Logistique Alpes Distribution",
      category: "Bâtiment industriel",
      location: "Chambéry, France",
      date: "2023",
      description: "Entrepôt industriel de 15000m² avec structure mixte acier-béton. Optimisation des portées pour réduire les coûts.",
      image: "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Factory className="h-6 w-6" />,
      details: ["15000m² de surface", "Structure mixte", "Portées optimisées", "Charges d'exploitation élevées"]
    },
    {
      id: 4,
      title: "Tour de bureaux Horizon",
      category: "IGH Tertiaire",
      location: "Saint-Étienne, France",
      date: "2024",
      description: "Immeuble de grande hauteur de 22 étages. Calculs au vent, études sismiques et modélisation BIM complète.",
      image: "https://images.pexels.com/photos/2157404/pexels-photo-2157404.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Building className="h-6 w-6" />,
      details: ["22 étages", "IGH catégorie GHA", "Études sismiques", "Modélisation BIM"]
    },
    {
      id: 5,
      title: "Passerelle piétonne du Parc Central",
      category: "Ouvrage d'art",
      location: "Annecy, France",
      date: "2023",
      description: "Passerelle piétonne en acier de 45m de portée avec tablier en bois. Design architectural et calculs de confort vibratoire.",
      image: "https://images.pexels.com/photos/1314543/pexels-photo-1314543.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Bridge className="h-6 w-6" />,
      details: ["Structure acier", "Tablier bois", "Design architectural", "Confort vibratoire"]
    },
    {
      id: 6,
      title: "Campus Universitaire Sciences",
      category: "Bâtiment public",
      location: "Valence, France",
      date: "2022",
      description: "Complexe de 3 bâtiments interconnectés avec auditorium de 500 places. Structure béton armé avec grandes portées.",
      image: "https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=800",
      icon: <Building className="h-6 w-6" />,
      details: ["3 bâtiments", "Auditorium 500 places", "Grandes portées", "Normes ERP"]
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Nos Réalisations
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Découvrez quelques-uns de nos projets les plus représentatifs de notre expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  {project.icon}
                  <span className="ml-2">{project.category}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                
                <div className="flex items-center text-sm text-slate-500 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="mr-4">{project.location}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{project.date}</span>
                </div>
                
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  {project.details.map((detail, index) => (
                    <div key={index} className="flex items-center text-sm text-slate-500">
                      <ArrowRight className="h-3 w-3 text-blue-500 mr-2 flex-shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>
                
                <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors duration-200 flex items-center">
                  Voir le projet complet
                  <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Nos chiffres clés
            </h3>
            <p className="text-slate-600">
              Plus de 15 ans d'expertise au service de vos projets
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-slate-600">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-slate-600">Ouvrages d'art</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">1M+</div>
              <div className="text-slate-600">m² étudiés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-slate-600">Satisfaction client</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;