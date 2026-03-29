import { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoadingState from './components/LoadingState';
import ResultsPage from './components/ResultsPage';
import { AnalysisResult } from './types';
import { scrapeWebsite } from './utils/scraper';
import { analyzeWithGemini } from './utils/gemini';

type AppState = 'landing' | 'loading' | 'results';

function App() {
  const [state, setState] = useState<AppState>('landing');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleSubmit = async (url: string) => {
    setState('loading');

    try {
      const websiteContent = await scrapeWebsite(url);

      const companyName = url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0].split('.')[0];

      await new Promise(resolve => setTimeout(resolve, 14000));

      const analysis = await analyzeWithGemini(websiteContent, companyName);

      setResult(analysis);
      setState('results');
    } catch (error) {
      console.error('Analysis error:', error);
      setState('landing');
      alert('An error occurred during analysis. Please try again.');
    }
  };

  const handleReset = () => {
    setState('landing');
    setResult(null);
  };

  return (
    <>
      {state === 'landing' && <LandingPage onSubmit={handleSubmit} />}
      {state === 'loading' && <LoadingState />}
      {state === 'results' && result && (
        <ResultsPage result={result} onReset={handleReset} />
      )}
    </>
  );
}

export default App;
