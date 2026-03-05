import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Users,
  FileText,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface DailyUpdate {
  id: string;
  title: string;
  description: string;
  date: string;
}

export default function Home() {
  const [dailyUpdates, setDailyUpdates] = useState<DailyUpdate[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDailyUpdates();
  }, []);

  const fetchDailyUpdates = async () => {
    try {
      const { data, error } = await supabase
        .from('daily_updates')
        .select('*')
        .order('date', { ascending: false })
        .limit(5);

      if (error) throw error;
      setDailyUpdates(data || []);
    } catch (error) {
      console.error('Error fetching daily updates:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === dailyUpdates.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? dailyUpdates.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    if (dailyUpdates.length > 0) {
      const timer = setInterval(nextSlide, 5000);
      return () => clearInterval(timer);
    }
  }, [dailyUpdates.length, currentSlide]);

  const features = [
    {
      title: 'SLM Legal Chat Assistant',
      description:
        'Get instant answers to your legal questions with our AI-powered chat assistant',
      icon: MessageSquare,
      link: '/chat',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Advocate / Lawyer Finder',
      description:
        'Find qualified lawyers and advocates specialized in your legal needs',
      icon: Users,
      link: '/lawyers',
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Government Law Updates',
      description:
        'Stay informed about the latest laws, regulations, and legal amendments',
      icon: FileText,
      link: '/updates',
      color: 'bg-orange-50 text-orange-600',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Smart Legal Assistance
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Empowering citizens with accessible legal information and connecting
          them with legal professionals
        </p>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Daily Government Law Updates
        </h2>

        <div className="relative bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl mx-auto">
          {loading ? (
            <div className="h-64 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : dailyUpdates.length > 0 ? (
            <>
              <div className="h-64 flex items-center justify-center p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    {dailyUpdates[currentSlide].title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {dailyUpdates[currentSlide].description}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(
                      dailyUpdates[currentSlide].date
                    ).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-6 w-6 text-gray-800" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="h-6 w-6 text-gray-800" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {dailyUpdates.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="h-64 flex items-center justify-center">
              <p className="text-gray-500">No updates available</p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Our Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link
              key={feature.title}
              to={feature.link}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-200"
            >
              <div
                className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
