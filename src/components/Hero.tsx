import React from 'react';
import { ArrowRight, Shield, Award, Users, Calculator, Building, Search } from 'lucide-react';
import { Target, CheckCircle, Lightbulb, } from 'lucide-react';
import { Calendar, User, Bookmark } from 'lucide-react';



const Hero: React.FC = () => {
  const services = [
    {
      icon: <Building className="h-8 w-8 text-blue-600" />,
      title: "Études de bâtiments",
      description: "Conception et dimensionnement de structures"
    },
    {
      icon: <Calculator className="h-8 w-8 text-blue-600" />,
      title: "Calculs de structures",
      description: "Analyses statiques et dynamiques"
    },
    {
      icon: <Search className="h-8 w-8 text-blue-600" />,
      title: "Expertise technique",
      description: "Diagnostics et évaluations"
    }
  ];

  const articles = [
    {
      id: 1,
      title: "L'évolution des normes parasismiques en 2024",
      excerpt: "Les nouvelles dispositions de l'Eurocode 8 et leur impact sur la conception des structures en zone sismique modérée.",
      date: "15 Mars 2024",
      author: "Pierre Dubois",
      category: "Réglementation",
      readTime: "5 min",
      image: "https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=600",
      featured: true
    },
    {
      id: 2,
      title: "BIM et calculs de structures : retour d'expérience",
      excerpt: "Comment l'intégration du BIM dans nos processus de calcul améliore la qualité et réduit les délais des projets.",
      date: "28 Février 2024",
      author: "Marie Lefort",
      category: "Innovation",
      readTime: "7 min",
      image: "https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 3,
      title: "Réhabilitation des structures béton : techniques modernes",
      excerpt: "Les dernières innovations en matière de renforcement et de réparation des ouvrages en béton armé.",
      date: "12 Février 2024",
      author: "Jean-Claude Martin",
      category: "Technique",
      readTime: "6 min",
      image: "https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 4,
      title: "Construction durable : l'acier recyclé dans nos projets",
      excerpt: "Notre engagement pour une construction plus respectueuse de l'environnement à travers l'utilisation d'acier recyclé.",
      date: "30 Janvier 2024",
      author: "Sophie Delacroix",
      category: "Environnement",
      readTime: "4 min",
      image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);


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
  

  const projects = [
    {
      title: "Résidence Les Jardins",
      location: "Lyon",
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "Résidentiel"
    },
    {
      title: "Pont de la Vallée",
      location: "Grenoble", 
      image: "https://images.pexels.com/photos/1619842/pexels-photo-1619842.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "Ouvrage d'art"
    },
    {
      title: "Centre Logistique",
      location: "Chambéry",
      image: "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=600",
      type: "Industriel"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Concevoir, Calculer,
              <span className="text-blue-400 block">Construire l'avenir</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
              Bureau d'étude technique spécialisé en génie civil pour tous vos projets de construction et d'infrastructure
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
                Nos Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200">
                Voir nos réalisations
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all duration-300">
              <Shield className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">15+ ans</h3>
              <p className="text-gray-300">d'expertise technique</p>
            </div>
            <div className="text-center bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all duration-300">
              <Award className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">200+</h3>
              <p className="text-gray-300">projets réalisés</p>
            </div>
            <div className="text-center bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 hover:bg-opacity-20 transition-all duration-300">
              <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">10</h3>
              <p className="text-gray-300">ingénieurs experts</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Notre Expertise
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Des solutions techniques complètes pour tous vos projets de construction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-blue-50 hover:shadow-lg transition-all duration-300 group">
                <div className="mb-4 flex justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center">
              Découvrir tous nos services
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* A PROPOS */}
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

      {/* Featured Projects Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Projets Phares
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Découvrez quelques-unes de nos réalisations les plus emblématiques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.type}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{project.location}</p>
                  <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors duration-200 flex items-center">
                    Voir le projet
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center">
              Voir toutes nos réalisations
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/** ACTUALITÉS */}

      <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Actualités & Expertise
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Découvrez nos derniers articles techniques et nos analyses sur l'évolution du génie civil
          </p>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-12">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 text-white flex flex-col justify-center">
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
                      Article vedette
                    </span>
                    <span className="text-blue-200 text-sm">{featuredArticle.category}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    {featuredArticle.title}
                  </h3>
                  <p className="text-blue-100 mb-6 leading-relaxed text-lg">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center text-blue-200 text-sm mb-6">
                    <User className="h-4 w-4 mr-2" />
                    <span className="mr-4">{featuredArticle.author}</span>
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="mr-4">{featuredArticle.date}</span>
                    <span>{featuredArticle.readTime} de lecture</span>
                  </div>
                  <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 inline-flex items-center w-fit">
                    Lire l'article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
                <div className="relative">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularArticles.map((article) => (
            <article key={article.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 text-slate-800 px-3 py-1 rounded-full text-sm font-medium">
                  {article.category}
                </div>
                <button className="absolute top-4 right-4 bg-white bg-opacity-90 p-2 rounded-full hover:bg-white transition-colors duration-200">
                  <Bookmark className="h-4 w-4 text-slate-600" />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-slate-600 mb-4 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center text-sm text-slate-500 mb-4">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-3">{article.author}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-3">{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                
                <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors duration-200 flex items-center">
                  Lire l'article
                  <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
        
      </div>
    </section>



      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Pourquoi nous choisir ?
              </h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Fort de plus de 15 ans d'expérience, notre bureau d'étude technique 
                accompagne vos projets avec expertise et rigueur.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Sécurité garantie</h3>
                    <p className="text-slate-600">Respect scrupuleux des normes et réglementations en vigueur</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Award className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Excellence technique</h3>
                    <p className="text-slate-600">Équipe d'ingénieurs expérimentés et certifiés</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Accompagnement personnalisé</h3>
                    <p className="text-slate-600">Suivi de projet et communication transparente</p>
                  </div>
                </div>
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
                  <div className="text-3xl font-bold">100%</div>
                  <div className="text-sm">Satisfaction client</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors duration-200 inline-flex items-center justify-center">
              Demander un devis gratuit
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200">
              Nous contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;