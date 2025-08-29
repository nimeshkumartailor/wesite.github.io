import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <Mail size={48} className="text-blue-400 mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Get the latest blog posts, tech insights, and exclusive content delivered 
            straight to your inbox. No spam, just quality content.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              disabled={isSubscribed}
              className={`px-8 py-4 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center ${
                isSubscribed
                  ? 'bg-green-600 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              {isSubscribed ? (
                'Subscribed! ✓'
              ) : (
                <>
                  Subscribe
                  <Send size={16} className="ml-2" />
                </>
              )}
            </button>
          </div>
        </form>

        <p className="text-sm text-slate-400 mt-4">
          Join 5,000+ developers who read my weekly newsletter
        </p>
      </div>
    </section>
  );
};

export default Newsletter;