import {
  Target,
  Users,
  Lightbulb,
  Shield,
  Brain,
  TrendingUp,
} from 'lucide-react';

export default function About() {
  const objectives = [
    {
      icon: Shield,
      title: 'Legal Awareness',
      description:
        'Empower citizens with comprehensive knowledge of their legal rights, duties, and available remedies under Indian law.',
    },
    {
      icon: Users,
      title: 'Access to Justice',
      description:
        'Bridge the gap between legal professionals and common citizens, making legal assistance accessible to everyone.',
    },
    {
      icon: Brain,
      title: 'AI-Powered Assistance',
      description:
        'Leverage Small Language Model (SLM) technology to provide instant, accurate responses to common legal queries.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Updates',
      description:
        'Keep users informed about the latest changes in laws, regulations, and government policies affecting their lives.',
    },
  ];

  const features = [
    {
      title: 'Smart Legal Chat Assistant',
      description:
        'An AI-powered chatbot trained on Indian legal frameworks to answer common legal questions instantly. Uses Small Language Model technology for efficient and accurate responses.',
    },
    {
      title: 'Lawyer Directory',
      description:
        'Connect with verified legal professionals specialized in various areas of law. Filter by expertise, location, and success rate to find the right advocate for your needs.',
    },
    {
      title: 'Real-Time Legal Updates',
      description:
        'Stay updated with the latest amendments, new laws, court judgments, and government notifications that impact your rights and responsibilities.',
    },
  ];

  return (
    <div className="bg-slate-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About Our Project</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            A Smart Legal Assistance Framework for Enhancing Legal Awareness and
            Access to Justice
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-16">
          <div className="flex items-center justify-center mb-6">
            <Target className="h-10 w-10 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">
              Project Vision
            </h2>
          </div>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto leading-relaxed">
            In India, millions of citizens face challenges in understanding their
            legal rights and accessing legal assistance due to complex legal
            language, lack of awareness, and limited accessibility to legal
            professionals. Our Smart Legal Assistance Framework aims to
            democratize legal knowledge by leveraging cutting-edge technology to
            provide instant, reliable, and accessible legal information to every
            citizen.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Project Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((objective) => (
              <div
                key={objective.title}
                className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 bg-blue-100 rounded-lg p-3">
                    <objective.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {objective.title}
                    </h3>
                    <p className="text-gray-600">{objective.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-center mb-6">
            <Lightbulb className="h-10 w-10 text-blue-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">Key Features</h2>
          </div>
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {index + 1}. {feature.title}
                </h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
            Technology Integration
          </h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              This prototype demonstrates the integration of modern web
              technologies with legal domain knowledge. The system is built
              using:
            </p>
            <ul className="space-y-2 mb-4">
              <li>
                <strong>React.js</strong> for a responsive and interactive user
                interface
              </li>
              <li>
                <strong>Supabase</strong> for secure data storage and real-time
                updates
              </li>
              <li>
                <strong>Small Language Model (SLM)</strong> integration framework
                for efficient AI-powered legal assistance
              </li>
              <li>
                <strong>RESTful APIs</strong> for seamless data communication
              </li>
            </ul>
            <p className="mb-4">
              The current implementation uses predefined legal knowledge for
              demonstration purposes. Future enhancements will integrate trained
              Small Language Models specifically fine-tuned on Indian legal
              corpus, enabling more sophisticated natural language understanding
              and context-aware responses.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 text-center border border-blue-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Academic Research Project
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto">
            This project is developed as part of academic research to explore the
            intersection of artificial intelligence, legal technology, and social
            impact. It serves as a prototype demonstrating how technology can be
            leveraged to enhance legal literacy and facilitate access to justice
            for all citizens, contributing to a more informed and empowered
            society.
          </p>
        </div>
      </div>
    </div>
  );
}
