import { useEffect, useState } from 'react';
import { Mail, Phone, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Lawyer {
  id: string;
  name: string;
  specialization: string;
  description: string;
  cases_won: number;
  phone: string;
  email: string;
  profile_image: string;
}

export default function LawyerFinder() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');

  useEffect(() => {
    fetchLawyers();
  }, []);

  const fetchLawyers = async () => {
    try {
      const { data, error } = await supabase
        .from('lawyers')
        .select('*')
        .order('cases_won', { ascending: false });

      if (error) throw error;
      setLawyers(data || []);
    } catch (error) {
      console.error('Error fetching lawyers:', error);
    } finally {
      setLoading(false);
    }
  };

  const specializations = [
    'All',
    ...Array.from(new Set(lawyers.map((l) => l.specialization))),
  ];

  const filteredLawyers =
    selectedSpecialization === 'All'
      ? lawyers
      : lawyers.filter((l) => l.specialization === selectedSpecialization);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Find Your Legal Expert
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Connect with experienced advocates and lawyers specialized in various
          areas of law
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3 justify-center">
        {specializations.map((spec) => (
          <button
            key={spec}
            onClick={() => setSelectedSpecialization(spec)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedSpecialization === spec
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLawyers.map((lawyer) => (
            <div
              key={lawyer.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-200"
            >
              <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                {lawyer.profile_image ? (
                  <img
                    src={lawyer.profile_image}
                    alt={lawyer.name}
                    className="w-32 h-32 rounded-full border-4 border-white object-cover"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center">
                    <span className="text-4xl text-gray-400">
                      {lawyer.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {lawyer.name}
                </h3>
                <p className="text-sm text-blue-600 font-medium mb-3">
                  {lawyer.specialization}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {lawyer.description}
                </p>

                <div className="flex items-center space-x-2 mb-4 p-3 bg-green-50 rounded-lg">
                  <Award className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-semibold text-green-700">
                    {lawyer.cases_won} Cases Won
                  </span>
                </div>

                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <a
                      href={`tel:${lawyer.phone}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {lawyer.phone}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <a
                      href={`mailto:${lawyer.email}`}
                      className="hover:text-blue-600 transition-colors break-all"
                    >
                      {lawyer.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredLawyers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            No lawyers found for the selected specialization.
          </p>
        </div>
      )}
    </div>
  );
}
