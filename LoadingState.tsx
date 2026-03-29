import { useEffect, useState } from 'react';
import { Loader2, CheckCircle } from 'lucide-react';
import { LoadingStep } from '../types';

const LOADING_STEPS: LoadingStep[] = [
  { text: 'Analyzing website...', completed: false },
  { text: 'Identifying ICP...', completed: false },
  { text: 'Extracting value proposition...', completed: false },
  { text: 'Generating outbound angles...', completed: false },
];

export default function LoadingState() {
  const [steps, setSteps] = useState<LoadingStep[]>(LOADING_STEPS);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep >= LOADING_STEPS.length) return;

    const timer = setTimeout(() => {
      setSteps((prev) =>
        prev.map((step, index) =>
          index === currentStep ? { ...step, completed: true } : step
        )
      );
      setCurrentStep((prev) => prev + 1);
    }, 3500);

    return () => clearTimeout(timer);
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Analyzing Your SaaS
            </h2>
            <p className="text-slate-600">
              Our AI is working on personalized outbound angles for you...
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center space-x-4 p-4 rounded-xl transition-all ${
                  step.completed
                    ? 'bg-green-50 border-2 border-green-200'
                    : index === currentStep
                    ? 'bg-indigo-50 border-2 border-indigo-200'
                    : 'bg-slate-50 border-2 border-slate-200'
                }`}
              >
                {step.completed ? (
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                ) : index === currentStep ? (
                  <Loader2 className="w-6 h-6 text-indigo-600 animate-spin flex-shrink-0" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-slate-300 flex-shrink-0" />
                )}
                <span
                  className={`text-lg font-medium ${
                    step.completed
                      ? 'text-green-700'
                      : index === currentStep
                      ? 'text-indigo-700'
                      : 'text-slate-500'
                  }`}
                >
                  {step.text}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
