import { useState, useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatResponse {
  question: string;
  answer: string;
  category: string;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I am your Smart Legal Assistant. I can help you with common legal questions. Try asking me about filing consumer complaints, traffic violations, FIR registration, or cybercrime reporting.',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [chatResponses, setChatResponses] = useState<ChatResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchChatResponses();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchChatResponses = async () => {
    try {
      const { data, error } = await supabase
        .from('chat_responses')
        .select('*');

      if (error) throw error;
      setChatResponses(data || []);
    } catch (error) {
      console.error('Error fetching chat responses:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const findBestMatch = (userQuestion: string): string => {
    const lowerQuestion = userQuestion.toLowerCase();

    for (const response of chatResponses) {
      const lowerStoredQuestion = response.question.toLowerCase();

      if (
        lowerQuestion.includes(lowerStoredQuestion.toLowerCase()) ||
        lowerStoredQuestion.includes(lowerQuestion)
      ) {
        return response.answer;
      }

      const keywords = lowerStoredQuestion.split(' ');
      const matchCount = keywords.filter((keyword) =>
        lowerQuestion.includes(keyword)
      ).length;

      if (matchCount >= Math.ceil(keywords.length / 2)) {
        return response.answer;
      }
    }

    return "I apologize, but I don't have specific information about that question. However, I can help you with:\n\n• Filing consumer complaints\n• Traffic violations and fines\n• FIR registration process\n• Cybercrime reporting\n• Arrest rights\n• Property registration\n\nPlease try asking about one of these topics.";
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    setTimeout(() => {
      const botResponse = findBestMatch(inputText);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    'How to file a consumer complaint?',
    'What is the traffic fine for helmet violation?',
    'How to register FIR?',
    'How to report cybercrime?',
  ];

  const handleSuggestedQuestion = (question: string) => {
    setInputText(question);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-slate-50">
      <div className="w-64 bg-white border-r border-gray-200 p-4 hidden md:block">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Chat History
        </h2>
        <div className="space-y-2">
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-700 font-medium">Current Chat</p>
            <p className="text-xs text-gray-500 mt-1">
              {messages.length} messages
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Suggested Questions
          </h3>
          <div className="space-y-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestion(question)}
                className="w-full text-left p-2 text-xs text-gray-600 hover:bg-gray-50 rounded transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-900">
            Legal Chat Assistant
          </h1>
          <p className="text-sm text-gray-500">
            Ask me anything about legal procedures and rights
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`flex max-w-3xl ${
                  message.sender === 'user'
                    ? 'flex-row-reverse'
                    : 'flex-row'
                } space-x-3`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user'
                      ? 'bg-blue-600 ml-3'
                      : 'bg-gray-200 mr-3'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <User className="h-5 w-5 text-white" />
                  ) : (
                    <Bot className="h-5 w-5 text-gray-600" />
                  )}
                </div>

                <div
                  className={`px-4 py-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-800 border border-gray-200'
                  }`}
                >
                  <p className="whitespace-pre-line text-sm leading-relaxed">
                    {message.text}
                  </p>
                  <p
                    className={`text-xs mt-2 ${
                      message.sender === 'user'
                        ? 'text-blue-100'
                        : 'text-gray-400'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('en-IN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="flex space-x-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                  <Bot className="h-5 w-5 text-gray-600" />
                </div>
                <div className="px-4 py-3 rounded-lg bg-white border border-gray-200">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: '0.1s' }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: '0.2s' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto flex space-x-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your legal question here..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={!inputText.trim() || loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
