import { Mail, Lightbulb, Calendar, ArrowLeft } from 'lucide-react';
import { AnalysisResult } from '../types';

interface ResultsPageProps {
  result: AnalysisResult;
  onReset: () => void;
}

export default function ResultsPage({ result, onReset }: ResultsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={onReset}
          className="flex items-center space-x-2 text-white hover:text-indigo-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Analyze Another Company</span>
        </button>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-3">
              Your Outbound Strategy
            </h1>
            <p className="text-xl text-slate-600">
              for <span className="text-indigo-600 font-semibold">{result.company}</span>
            </p>
          </div>

          <div className="mb-10 p-6 bg-slate-50 rounded-xl">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
              Quick Overview
            </h3>
            <div className="space-y-3 text-slate-700">
              <p>
                <span className="font-semibold">Product:</span> {result.productDescription}
              </p>
              <p>
                <span className="font-semibold">Target Audience:</span> {result.targetAudience}
              </p>
              <p>
                <span className="font-semibold">Value Proposition:</span> {result.valueProposition}
              </p>
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-indigo-100 p-2 rounded-lg">
                <Mail className="w-6 h-6 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Your Outbound Angles
              </h2>
            </div>

            <div className="space-y-6">
              {result.angles.map((angle, index) => (
                <div
                  key={index}
                  className="border-2 border-slate-200 rounded-xl p-6 hover:border-indigo-300 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-slate-900">
                      {angle.name}
                    </h3>
                    <span className="bg-indigo-100 text-indigo-700 text-sm font-semibold px-3 py-1 rounded-full">
                      Angle {index + 1}
                    </span>
                  </div>

                  <p className="text-slate-600 mb-4">{angle.description}</p>

                  <div className="space-y-3">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <p className="text-sm font-semibold text-blue-900 mb-1">
                        Subject Line:
                      </p>
                      <p className="text-blue-800">{angle.subjectLine}</p>
                    </div>

                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                      <p className="text-sm font-semibold text-green-900 mb-1">
                        Opening Line:
                      </p>
                      <p className="text-green-800">{angle.openingLine}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-amber-100 p-2 rounded-lg">
                <Lightbulb className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Quick Wins</h2>
            </div>

            <div className="space-y-4">
              {result.quickWins.map((win, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {win.title}
                  </h3>
                  <p className="text-slate-700">{win.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-slate-200 pt-8">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-8 text-center text-white">
              <div className="flex items-center justify-center mb-4">
                <Calendar className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-3">
                Want Help Implementing These Angles?
              </h3>
              <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
                Book a free 30-minute strategy call to discuss how to turn these angles
                into a high-converting outbound campaign that books qualified demos.
              </p>
              <a
                href="https://cal.com/ishan-saini/strategy-call?overlayCalendar=true"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-indigo-600 font-bold py-4 px-8 rounded-xl hover:bg-indigo-50 transition-all transform hover:scale-105 shadow-lg text-lg"
              >
                Book a Free Strategy Call
              </a>
            </div>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm">
          Generated by DemoFlow AI - Powered by advanced AI analysis
        </p>
      </div>
    </div>
  );
}
