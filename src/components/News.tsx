import React from 'react';
import { Calendar, User, ArrowRight, Bookmark } from 'lucide-react';

const News: React.FC = () => {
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

  return (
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

        {/* Newsletter Subscription */}
        <div className="mt-16 bg-slate-800 rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Restez informé de nos dernières actualités
          </h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Recevez notre newsletter mensuelle avec nos derniers articles techniques, 
            analyses du secteur et actualités réglementaires
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-grow px-4 py-3 rounded-lg border border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 whitespace-nowrap">
              S'abonner
            </button>
          </div>
          <p className="text-slate-400 text-sm mt-4">
            Pas de spam. Désabonnement possible à tout moment.
          </p>
        </div>
      </div>
    </section>
  );
};

export default News;