import React, { useEffect, useState } from 'react';
import { Search, Filter, Heart, MapPin, Bed, Bath, Square, Phone, Mail, Home, Building, Key, Settings } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailsModal from '../components/PropertyDetailsModal';
import AgentCard from '../components/AgentCard';
import AgentDashboard from '../components/AgentDashboard';
import { useProperty } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';

const PropertiesPage: React.FC = () => {
  const { properties: initialProperties, agents } = useProperty();
  const [properties, setProperties] = useState(initialProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [category, setCategory] = useState<'all' | 'Maison' | 'Appartement' | 'Chambre' | 'Studio'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAgentDashboard, setShowAgentDashboard] = useState(false);

  const { user, logout, loading } = useAuth();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(localStorage.getItem('data') && JSON.parse(Object(localStorage.getItem('data'))).isAuthenticated || false);
  const [role, setRole] = useState(localStorage.getItem('data') && JSON.parse(Object(localStorage.getItem('data'))).role || 'utilisateur');

  const propertyTypes = [
    { value: 'all', label: 'Tous les types', icon: '🏠' },
    { value: 'maison', label: 'Maison', icon: '🏠' },
    { value: 'appartement', label: 'Appartement', icon: '🏢' },
    { value: 'chambre', label: 'Chambre', icon: '🛏️' },
    { value: 'studio', label: 'Studio', icon: '🏠' },
  ];

  const categories = [
    { value: 'all', label: 'Tout', icon: Home, color: 'bg-gray-600' },
    { value: 'Maison', label: 'Achat', icon: Key, color: 'bg-green-600' },
    { value: 'Appartement', label: 'Location', icon: Building, color: 'bg-blue-600' },
  ];

  useEffect(() => {
    setIsAuthenticated(!!user);
    localStorage.getItem('data') && setRole(JSON.parse(Object(localStorage.getItem('data'))).role);

  }, [user]);
  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.adresse.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = propertyType === 'all' || property.type === propertyType;
    const matchesCategory = category === 'all' || property.categories === category;
    return matchesSearch && matchesType && matchesCategory;
  });

  const handleViewDetails = (property: any) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProperty(null);
  };

  const handleUpdateProperties = (updatedProperties: any[]) => {
    setProperties(updatedProperties);
  };

  // Assign a random agent to each property for the modal
  const getRandomAgent = () => {
    return agents[Math.floor(Math.random() * agents.length)];
  };

  // Statistics
  const stats = {
    total: filteredProperties.length,
    achat: properties.filter(p => p.categories === 'Maison').length,
    location: properties.filter(p => p.categories === 'Appartement').length,
    filtered: filteredProperties.length
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <h1 className="text-4xl font-bold">
              Biens <span className="text-orange-500">Immobiliers</span>
            </h1>
            {isAuthenticated && role !== 'utilisateur' ?
              (
                <button
                  onClick={() => setShowAgentDashboard(!showAgentDashboard)}
                  className={`p-3 rounded-lg transition-all duration-200 hover:scale-105 ${showAgentDashboard
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  title={showAgentDashboard ? 'Voir les annonces' : 'Gestion des annonces'}
                >
                  <Settings className="w-6 h-6" />
                </button>
              ) : undefined
            }
          </div>
          <p className="text-xl text-gray-300">
            {showAgentDashboard
              ? 'Gérez vos annonces immobilières'
              : 'Découvrez notre sélection de biens d\'exception'
            }
          </p>

          {/* Statistics */}
          <div className="flex justify-center space-x-8 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{stats.total}</div>
              <div className="text-sm text-gray-400">Total biens</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{stats.achat}</div>
              <div className="text-sm text-gray-400">À vendre</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">{stats.location}</div>
              <div className="text-sm text-gray-400">À louer</div>
            </div>
          </div>
        </div>

        {showAgentDashboard ? (
          /* Agent Dashboard */
          <AgentDashboard
            properties={properties}
            onUpdateProperties={handleUpdateProperties}
          />
        ) : (
          <>
            {/* Category Selection */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-gray-700">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold mb-2">Que recherchez-vous ?</h2>
              </div>

              {/* Category Buttons */}
              <div className="flex justify-center gap-4 mb-6">
                {categories.map((cat) => {
                  const IconComponent = cat.icon;
                  return (
                    <button
                      key={cat.value}
                      onClick={() => setCategory(cat.value as 'all' | 'Maison' | 'Appartement')}
                      className={`flex items-center space-x-3 px-8 py-4 rounded-xl transition-all duration-200 ${category === cat.value
                        ? `${cat.color} text-white shadow-lg scale-105`
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:scale-105'
                        }`}
                    >
                      <IconComponent className="w-6 h-6" />
                      <span className="font-semibold text-lg">{cat.label}</span>
                      <span className="bg-white/20 px-2 py-1 rounded-full text-sm">
                        {cat.value === 'all' ? stats.total :
                          cat.value === 'Maison' ? stats.achat : stats.location}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Property Type Buttons */}
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                {propertyTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setPropertyType(type.value)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-200 ${propertyType === type.value
                      ? 'bg-orange-500 text-white shadow-lg scale-105'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:scale-105'
                      }`}
                  >
                    <span className="text-lg">{type.icon}</span>
                    <span className="font-medium">{type.label}</span>
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1 max-w-2xl mx-auto">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Rechercher par titre ou ville..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Results count */}
              <div className="text-center mt-4 text-gray-400">
                {stats.filtered} bien(s) trouvé(s)
                {category !== 'all' && ` en ${category}`}
                {propertyType !== 'all' && ` - ${propertyType}`}
              </div>
            </div>

            {/* Content */}
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Properties Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onViewDetails={() => handleViewDetails(property)}
                    />
                  ))}
                </div>

                {/* No results message */}
                {filteredProperties.length === 0 && (
                  <div className="text-center py-12">
                    <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
                      <Home className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-white mb-2">
                        Aucun bien trouvé
                      </h3>
                      <p className="text-gray-400 mb-4">
                        Essayez de modifier vos critères de recherche
                      </p>
                      <button
                        onClick={() => {
                          setSearchTerm('');
                          setPropertyType('all');
                          setCategory('all');
                        }}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-all duration-200 hover:scale-105"
                      >
                        Réinitialiser les filtres
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Agents Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 sticky top-24">
                  <h3 className="text-xl font-semibold mb-6 text-center">
                    Nos <span className="text-orange-500">Agents</span>
                  </h3>
                  <div className="space-y-4">
                    {agents.map((agent) => (
                      <AgentCard key={agent.id} agent={agent} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Property Details Modal */}
        {selectedProperty && (
          <PropertyDetailsModal
            property={selectedProperty}
            agent={getRandomAgent()}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </div>
  );
};

export default PropertiesPage;