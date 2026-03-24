import { useState, useRef, useEffect } from 'react';

const MOCK_ACCENTS = [
  { accent: 'Scottish English', region: 'United Kingdom' },
  { accent: 'Southern American', region: 'United States' },
  { accent: 'Australian English', region: 'Australia' },
  { accent: 'Indian English', region: 'South Asia' },
  { accent: 'Irish English', region: 'Ireland' },
  { accent: 'Canadian English', region: 'Canada' },
  { accent: 'Received Pronunciation', region: 'United Kingdom' },
  { accent: 'Midwestern American', region: 'United States' },
];

function AudioWave({ active }) {
  return (
    <div className="flex items-center justify-center gap-[3px] h-12">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className={`w-[3px] rounded-full transition-all duration-150 ${
            active ? 'bg-teal-400' : 'bg-gray-200'
          }`}
          style={{
            height: active ? `${12 + Math.sin(Date.now() / 200 + i) * 16 + Math.random() * 8}px` : '8px',
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
}

function LiveWave({ active }) {
  const [bars, setBars] = useState(Array(24).fill(8));

  useEffect(() => {
    if (!active) {
      setBars(Array(24).fill(8));
      return;
    }
    const interval = setInterval(() => {
      setBars(Array.from({ length: 24 }, () => 8 + Math.random() * 28));
    }, 100);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="flex items-center justify-center gap-[3px] h-12">
      {bars.map((h, i) => (
        <div
          key={i}
          className={`w-[3px] rounded-full transition-all duration-100 ${active ? 'bg-teal-400' : 'bg-gray-200'}`}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}

export default function AccentDetector() {
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const analyzeAudio = () => {
    setIsLoading(true);
    setResult(null);
    setTimeout(() => {
      const pick = MOCK_ACCENTS[Math.floor(Math.random() * MOCK_ACCENTS.length)];
      const confidence = Math.round(70 + Math.random() * 25);
      setResult({ ...pick, confidence });
      setIsLoading(false);
    }, 1800);
  };

  const handleMicToggle = () => {
    if (isListening) {
      setIsListening(false);
      analyzeAudio();
    } else {
      setIsListening(true);
      setResult(null);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsListening(false);
      analyzeAudio();
    }
  };

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-base">Accent Detector</h3>
          <p className="text-xs text-gray-400">Group GA 27: Kalash, Aditya P., Aditya S.</p>
        </div>
      </div>

      {/* Audio Wave */}
      <div className="bg-gray-50 rounded-xl p-4 mb-4">
        <LiveWave active={isListening} />
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <button
          onClick={handleMicToggle}
          className={`flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200
            ${isListening
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md hover:shadow-lg'
            }`}
        >
          {isListening ? (
            <>
              <span className="w-3 h-3 rounded-full bg-white animate-pulse" />
              Stop Listening
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Microphone
            </>
          )}
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold text-sm
                     hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50 transition-all duration-200"
        >
          Upload Audio
        </button>
        <input ref={fileInputRef} type="file" accept="audio/*" onChange={handleFileUpload} className="hidden" />
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="mt-5 flex items-center justify-center gap-3 py-4">
          <div className="spinner" style={{ borderTopColor: '#0d9488' }} />
          <span className="text-sm font-medium text-teal-600">Extracting features...</span>
        </div>
      )}

      {/* Result */}
      {result && !isLoading && (
        <div className="mt-5 animate-slide-up">
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-5">
            <span className="text-xs font-semibold text-teal-500 uppercase tracking-wider">Predicted Accent</span>
            <div className="mt-2 text-2xl font-extrabold text-teal-700">{result.accent}</div>
            <div className="text-xs text-teal-500 mt-1">📍 {result.region}</div>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-teal-500 font-medium">Confidence</span>
                <span className="text-xs font-bold text-teal-600">{result.confidence}%</span>
              </div>
              <div className="w-full h-2.5 bg-teal-100 rounded-full overflow-hidden">
                <div className="h-full bg-teal-500 rounded-full transition-all duration-700" style={{ width: `${result.confidence}%` }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
