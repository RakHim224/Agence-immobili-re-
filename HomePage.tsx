import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Users, Settings } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-transparent z-10"></div>
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/3935350/pexels-photo-3935350.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Modern building"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Bienvenue sur notre{' '}
              <span className="text-orange-500">plateforme de gestion immobilière</span>{' '}
              <span className="text-orange-500">Asimmo</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Découvrez une nouvelle façon de gérer vos biens immobiliers avec notre plateforme 
              innovante. Trouvez le bien parfait, connectez-vous avec des agents experts et 
              profitez de services complets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/biens-immobiliers"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center group"
              >
                Explorer les biens
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="border border-orange-500 hover:bg-orange-500/10 text-orange-500 px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center"
              >
                Nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Pourquoi choisir <span className="text-orange-500">Asimmo</span> ?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Une plateforme complète pour tous vos besoins immobiliers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-orange-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Home className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Biens d'exception</h3>
              <p className="text-gray-300">
                Découvrez notre sélection de biens immobiliers de qualité, 
                soigneusement choisis pour répondre à vos attentes.
              </p>
            </div>

            <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-orange-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Agents experts</h3>
              <p className="text-gray-300">
                Notre équipe d'agents immobiliers expérimentés vous accompagne 
                tout au long de votre projet.
              </p>
            </div>

            <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="bg-orange-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Settings className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Services complets</h3>
              <p className="text-gray-300">
                De la recherche à la finalisation, bénéficiez d'un service 
                complet et personnalisé.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;