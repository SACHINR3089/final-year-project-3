import { useEffect, useState } from 'react';
import { Calendar, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LawUpdate {
  id: string;
  title: string;
  description: string;
  category: string;
  update_date: string;
}

export default function LawUpdates() {
  const [updates, setUpdates] = useState<LawUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchUpdates();
  }, []);

  const fetchUpdates = async () => {
    try {
      const { data, error } = await supabase
        .from('law_updates')
        .select('*')
        .order('update_date', { ascending: false });

      if (error) throw error;
      setUpdates(data || []);
    } catch (error) {
      console.error('Error fetching law updates:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'All',
    ...Array.from(new Set(updates.map((u) => u.category))),
  ];

  const filteredUpdates =
    selectedCategory === 'All'
      ? updates
      : updates.filter((u) => u.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Traffic: 'bg-blue-100 text-blue-800 border-blue-300',
      'Consumer Protection': 'bg-green-100 text-green-800 border-green-300',
      Cybercrime: 'bg-red-100 text-red-800 border-red-300',
      Tax: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Data Protection': 'bg-purple-100 text-purple-800 border-purple-300',
      Labour: 'bg-orange-100 text-orange-800 border-orange-300',
    };
    return (
      colors[category] || 'bg-gray-100 text-gray-800 border-gray-300'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Government Law & Regulation Updates
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Stay informed about the latest changes in laws, regulations, and
          legal amendments
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredUpdates.map((update) => (
            <div
              key={update.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {update.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(update.update_date).toLocaleDateString(
                          'en-IN',
                          {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          }
                        )}
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${getCategoryColor(
                    update.category
                  )}`}
                >
                  <Tag className="h-3 w-3" />
                  <span>{update.category}</span>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">
                {update.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredUpdates.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">
            No updates found for the selected category.
          </p>
        </div>
      )}
    </div>
  );
}
