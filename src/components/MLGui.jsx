import { useState } from 'react';
import { classifyText } from '../utils/classifier';

const CATEGORY_STYLES = {
  red: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
    bar: 'bg-red-500',
    icon: '🔴',
  },
  yellow: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    bar: 'bg-amber-500',
    icon: '🟡',
  },
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    bar: 'bg-blue-500',
    icon: '🔵',
  },
  green: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    bar: 'bg-emerald-500',
    icon: '🟢',
  },
};

const SAMPLE_EMAILS = [
  {
    label: 'Urgent',
    text: 'URGENT: The server is down and we need to fix this critical issue immediately. The deadline is in 2 hours and this is an emergency — action required ASAP!',
  },
  {
    label: 'Spam',
    text: 'Congratulations! You have won a FREE iPhone! Click here to claim your prize now. Limited time offer — act now before this exclusive deal expires!',
  },
  {
    label: 'General',
    text: 'Hi team, just wanted to share the meeting notes from today. Please review the attached document and let me know if you have any questions. Thanks!',
  },
];

export default function MLGui() {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setResult(null);

    // Simulate 1.5s API latency
    setTimeout(() => {
      const classification = classifyText(inputText);
      setResult(classification);
      setIsLoading(false);
    }, 1500);
  };

  const handleSample = (text) => {
    setInputText(text);
    setResult(null);
  };

  const style = result ? CATEGORY_STYLES[result.color] : null;

  return (
    <section id="ml-gui" className="py-20 bg-white">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-accent-50 text-accent-700 text-xs font-semibold rounded-full mb-4">
            Interactive Demo
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Smart Inbox Assistant
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Paste an email below and let the model classify it into the right category.
            Try one of the sample emails or write your own!
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Sample Buttons */}
          <div className="flex flex-wrap gap-2 justify-center">
            {SAMPLE_EMAILS.map((sample) => (
              <button
                key={sample.label}
                onClick={() => handleSample(sample.text)}
                className="text-xs font-medium px-3 py-1.5 rounded-full border border-gray-200 text-gray-600
                           hover:border-accent-400 hover:text-accent-700 hover:bg-accent-50 transition-all duration-200"
              >
                Try "{sample.label}" email
              </button>
            ))}
          </div>

          {/* Input Card */}
          <div className="card p-6">
            <label htmlFor="email-input" className="block text-sm font-semibold text-gray-700 mb-2">
              Email Content
            </label>
            <textarea
              id="email-input"
              rows={5}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700
                         placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-500
                         focus:border-transparent resize-none transition-all duration-200"
              placeholder="Paste or type an email here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button
              id="analyze-btn"
              onClick={handleAnalyze}
              disabled={!inputText.trim() || isLoading}
              className="btn-primary w-full mt-4 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-md"
            >
              {isLoading ? (
                <span className="flex items-center gap-3">
                  <span className="spinner" />
                  Processing...
                </span>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Analyze Text
                </>
              )}
            </button>
          </div>

          {/* Results Card */}
          {result && (
            <div className="card p-6 animate-slide-up">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Classification Results
              </h3>

              <div className="space-y-5">
                {/* Category Tag */}
                <div>
                  <span className="text-xs text-gray-500 font-medium">Predicted Category</span>
                  <div className="mt-2">
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold
                                  border ${style.bg} ${style.text} ${style.border}`}
                    >
                      <span>{style.icon}</span>
                      {result.category}
                    </span>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 font-medium">Confidence Score</span>
                    <span className={`text-sm font-bold ${style.text}`}>{result.confidence}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${style.bar} transition-all duration-1000 ease-out`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>

                {/* Additional Info */}
                <div className="pt-3 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  This is a simulated demo using keyword-based classification
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
