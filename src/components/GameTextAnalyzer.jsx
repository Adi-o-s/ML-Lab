import { useState } from 'react';

const MOCK_GENRES = ['RPG', 'FPS', 'Strategy', 'Adventure', 'Simulation', 'Puzzle', 'Action', 'Sports', 'Horror', 'Platformer'];
const MOCK_SENTIMENTS = ['Very Positive', 'Positive', 'Mixed', 'Negative'];
const MOCK_AGE_RATINGS = ['E (Everyone)', 'E10+', 'T (Teen)', 'M (Mature)', 'AO (Adults Only)'];

const SENTIMENT_COLORS = {
  'Very Positive': { bg: 'bg-emerald-100', text: 'text-emerald-700' },
  'Positive': { bg: 'bg-green-100', text: 'text-green-700' },
  'Mixed': { bg: 'bg-amber-100', text: 'text-amber-700' },
  'Negative': { bg: 'bg-red-100', text: 'text-red-700' },
};

export default function GameTextAnalyzer() {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setResult(null);

    setTimeout(() => {
      const lower = inputText.toLowerCase();

      // Genre detection via keywords
      let genre = MOCK_GENRES[Math.floor(Math.random() * MOCK_GENRES.length)];
      if (lower.includes('combat') || lower.includes('fight') || lower.includes('weapon')) genre = 'Action';
      else if (lower.includes('quest') || lower.includes('level up') || lower.includes('character')) genre = 'RPG';
      else if (lower.includes('shoot') || lower.includes('gun') || lower.includes('fps')) genre = 'FPS';
      else if (lower.includes('puzzle') || lower.includes('solve') || lower.includes('brain')) genre = 'Puzzle';
      else if (lower.includes('scary') || lower.includes('horror') || lower.includes('dark')) genre = 'Horror';
      else if (lower.includes('build') || lower.includes('farm') || lower.includes('manage')) genre = 'Simulation';
      else if (lower.includes('strategy') || lower.includes('army') || lower.includes('command')) genre = 'Strategy';

      // Sentiment
      let sentiment;
      if (lower.includes('amazing') || lower.includes('best') || lower.includes('love') || lower.includes('perfect'))
        sentiment = 'Very Positive';
      else if (lower.includes('good') || lower.includes('fun') || lower.includes('enjoy') || lower.includes('great'))
        sentiment = 'Positive';
      else if (lower.includes('bad') || lower.includes('boring') || lower.includes('terrible') || lower.includes('hate'))
        sentiment = 'Negative';
      else
        sentiment = MOCK_SENTIMENTS[Math.floor(Math.random() * MOCK_SENTIMENTS.length)];

      // Age Rating
      let ageRating;
      if (lower.includes('blood') || lower.includes('violent') || lower.includes('gore') || lower.includes('mature'))
        ageRating = 'M (Mature)';
      else if (lower.includes('kid') || lower.includes('family') || lower.includes('cartoon'))
        ageRating = 'E (Everyone)';
      else
        ageRating = MOCK_AGE_RATINGS[Math.floor(Math.random() * MOCK_AGE_RATINGS.length)];

      const genreConfidence = Math.round(70 + Math.random() * 25);
      setResult({ genre, sentiment, ageRating, genreConfidence });
      setIsLoading(false);
    }, 1500);
  };

  const sentimentStyle = result ? SENTIMENT_COLORS[result.sentiment] || { bg: 'bg-gray-100', text: 'text-gray-700' } : null;

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-base">Game Text Analyzer</h3>
          <p className="text-xs text-gray-400">Group GA 27: Kalash, Aditya P., Aditya S.</p>
        </div>
      </div>

      {/* Input */}
      <textarea
        rows={5}
        className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700
                   placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400
                   focus:border-transparent resize-none transition-all duration-200"
        placeholder="Paste a game description or review here..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button
        onClick={analyze}
        disabled={!inputText.trim() || isLoading}
        className="w-full mt-3 py-3 bg-indigo-600 text-white font-semibold text-sm rounded-xl
                   hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all duration-200
                   disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <div className="spinner" style={{ borderTopColor: '#fff', width: '18px', height: '18px', borderWidth: '2px' }} />
            Processing NLP...
          </span>
        ) : (
          <>
            <span className="mr-2">✨</span> Generate Insights
          </>
        )}
      </button>

      {/* Results */}
      {result && !isLoading && (
        <div className="mt-5 space-y-3 animate-slide-up">
          {/* Genre */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Genre</span>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="text-lg font-extrabold text-indigo-700">🎮 {result.genre}</span>
              <span className="text-xs font-bold text-indigo-400 ml-auto">{result.genreConfidence}%</span>
            </div>
          </div>

          {/* Sentiment + Age in row */}
          <div className="grid grid-cols-2 gap-3">
            <div className={`${sentimentStyle.bg} rounded-xl p-4 border border-transparent`}>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Sentiment</span>
              <div className={`mt-1 text-sm font-bold ${sentimentStyle.text}`}>{result.sentiment}</div>
            </div>
            <div className="bg-gray-100 rounded-xl p-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Age Rating</span>
              <div className="mt-1 text-sm font-bold text-gray-700">{result.ageRating}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
