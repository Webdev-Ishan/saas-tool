import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface LandingPageProps {
  onSubmit: (url: string) => void;
}

export default function LandingPage({ onSubmit }: LandingPageProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter a website URL or company name');
      return;
    }

    onSubmit(url.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-indigo-600 p-3 rounded-xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
            DemoFlow AI
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Generate Tailored Cold Email Angles in Seconds
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover how to improve your outbound messaging and book more qualified demos
            with personalized cold email strategies based on your SaaS product.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="url"
                className="block text-sm font-semibold text-slate-700 mb-3"
              >
                Enter Your Website URL or Company Name
              </label>
              <input
                type="text"
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="e.g., https://yourcompany.com or YourCompany"
                className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-lg"
              />
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl text-lg"
            >
              Generate My Outbound Angles
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-indigo-600 mb-1">3-5</div>
                <div className="text-sm text-slate-600">Tailored Angles</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-600 mb-1">15s</div>
                <div className="text-sm text-slate-600">Analysis Time</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-600 mb-1">100%</div>
                <div className="text-sm text-slate-600">Free Tool</div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm mt-8">
          Powered by AI to help SaaS founders book more qualified demos
        </p>
      </div>
    </div>
  );
}
