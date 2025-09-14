import React, { useState } from 'react';
import { 
  Home, 
  Search, 
  FileText, 
  Calculator, 
  Users, 
  Shield, 
  Clock, 
  Award,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import AppointmentModal from '../components/AppointmentModal';

const ServicesPage: React.FC = () => {
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  const services = [
    {
      icon: Search,
      title: "Recherche Personnalisée",
      description: "Trouvez le bien idéal grâce à notre service de recherche sur mesure",
      features: ["Critères spécifiques", "Alertes personnalisées", "Visites organisées"]
    },
    {
      icon: FileText,
      title: "Gestion Administrative",
      description: "Nous nous occupons de toutes les démarches administratives pour vous",
      features: ["Dossiers complets", "Suivi légal", "Documentation"]
    },
    {
      icon: Calculator,
      title: "Estimation Gratuite",
      description: "Obtenez une estimation précise de votre bien immobilier",
      features: ["Analyse de marché", "Rapport détaillé", "Conseil pricing"]
    },
    {
      icon: Users,
      title: "Accompagnement Expert",
      description: "Nos agents vous accompagnent à chaque étape de votre projet",
      features: ["Conseils personnalisés", "Négociation", "Suivi complet"]
    },
    {
      icon: Shield,
      title: "Sécurité Juridique",
      description: "Transactions sécurisées avec notre équipe juridique",
      features: ["Vérifications légales", "Contrats sécurisés", "Garanties"]
    },
    {
      icon: Clock,
      title: "Service 24/7",
      description: "Support disponible en permanence pour vos urgences",
      features: ["Disponibilité continue", "Réactivité", "Support dédié"]
    }
  ];

  const handleAppointmentClick = () => {
    setIsAppointmentModalOpen(true);
  };

  const handleCloseAppointmentModal = () => {
    setIsAppointmentModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Nos <span className="text-orange-500">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez notre gamme complète de services immobiliers conçus pour 
            vous accompagner dans tous vos projets, de la recherche à la finalisation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className="bg-orange-500/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-500/30 transition-colors">
                  <IconComponent className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="text-xl font-semibold mb-4 group-hover:text-orange-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-400">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/20 rounded-2xl p-8 lg:p-12 border border-orange-500/30">
          <div className="text-center mb-8">
            <Award className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Prêt à commencer votre projet ?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Contactez nos experts dès aujourd'hui pour bénéficier d'un accompagnement 
              personnalisé et de conseils adaptés à vos besoins.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <Phone className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h4 className="font-semibold mb-1">Téléphone</h4>
              <p className="text-gray-300">+221 78 186 15 03</p>
            </div>
            <div className="text-center">
              <Mail className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h4 className="font-semibold mb-1">Email</h4>
              <p className="text-gray-300">contact@asimmo.com</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <h4 className="font-semibold mb-1">Adresse</h4>
              <p className="text-gray-300">Nord foire, Dakar</p>
            </div>
          </div>

          <div className="text-center">
            <button 
              onClick={handleAppointmentClick}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
            >
              Prendre rendez-vous
            </button>
          </div>
        </div>

        {/* Appointment Modal */}
        <AppointmentModal 
          isOpen={isAppointmentModalOpen}
          onClose={handleCloseAppointmentModal}
        />
      </div>
    </div>
  );
};

export default ServicesPage;