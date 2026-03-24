import { useState, useRef } from 'react';
import WLASLTranslator from './WLASLTranslator';
import AccentDetector from './AccentDetector';
import HeartDiseasePredictor from './HeartDiseasePredictor';
import GameTextAnalyzer from './GameTextAnalyzer';
import PosterGenreAI from './PosterGenreAI';

const MODELS = [
  {
    id: 'wlasl',
    label: 'Video',
    name: 'WLASL Translator',
    description: 'Sign language recognition from video',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    color: 'violet',
    component: WLASLTranslator,
  },
  {
    id: 'accent',
    label: 'Audio',
    name: 'Accent Detector',
    description: 'Detect accents from speech audio',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ),
    color: 'teal',
    component: AccentDetector,
  },
  {
    id: 'heart',
    label: 'Numeric',
    name: 'Cardiac Risk Predictor',
    description: 'Heart disease risk from clinical data',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    color: 'rose',
    component: HeartDiseasePredictor,
  },
  {
    id: 'game',
    label: 'Text',
    name: 'Game Text Analyzer',
    description: 'NLP analysis of game descriptions',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    color: 'indigo',
    component: GameTextAnalyzer,
  },
  {
    id: 'poster',
    label: 'Image',
    name: 'Poster Genre AI',
    description: 'Movie genre from poster images',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    color: 'amber',
    component: PosterGenreAI,
  },
];

const TAB_COLORS = {
  violet: { active: 'bg-violet-600 text-white shadow-violet-200', inactive: 'text-violet-600 hover:bg-violet-50' },
  teal: { active: 'bg-teal-600 text-white shadow-teal-200', inactive: 'text-teal-600 hover:bg-teal-50' },
  rose: { active: 'bg-rose-600 text-white shadow-rose-200', inactive: 'text-rose-600 hover:bg-rose-50' },
  indigo: { active: 'bg-indigo-600 text-white shadow-indigo-200', inactive: 'text-indigo-600 hover:bg-indigo-50' },
  amber: { active: 'bg-amber-600 text-white shadow-amber-200', inactive: 'text-amber-600 hover:bg-amber-50' },
};

export default function ModelShowcase() {
  const [activeModel, setActiveModel] = useState('wlasl');
  const [docs, setDocs] = useState({}); // { modelId: { name, url } }
  const [showDocViewer, setShowDocViewer] = useState(false);
  const docInputRef = useRef(null);

  const currentModel = MODELS.find((m) => m.id === activeModel);
  const ActiveComponent = currentModel.component;

  const handleDocUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setDocs((prev) => ({ ...prev, [activeModel]: { name: file.name, url, type: file.type } }));
    e.target.value = ''; // reset input
  };

  const currentDoc = docs[activeModel];

  return (
    <section id="models" className="py-20 bg-gray-50">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-accent-50 text-accent-700 text-xs font-semibold rounded-full mb-4">
            Interactive Demos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            ML Model Showcase
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Try out different ML models covering video, audio, text, numeric, and image modalities.
            All demos run entirely in the browser.
          </p>
        </div>

        {/* Model Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {MODELS.map((model) => {
            const isActive = activeModel === model.id;
            const tabColor = TAB_COLORS[model.color];
            const hasDoc = !!docs[model.id];
            return (
              <button
                key={model.id}
                onClick={() => { setActiveModel(model.id); setShowDocViewer(false); }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
                            transition-all duration-200 relative ${
                              isActive
                                ? `${tabColor.active} shadow-lg`
                                : `${tabColor.inactive} bg-white border border-gray-100`
                            }`}
              >
                {model.icon}
                <span className="hidden sm:inline">{model.name}</span>
                <span className="sm:hidden">{model.label}</span>
                {hasDoc && (
                  <span className="w-2 h-2 bg-emerald-400 rounded-full absolute -top-0.5 -right-0.5 ring-2 ring-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Component + Doc Panel */}
        <div className="max-w-xl mx-auto" key={activeModel}>
          {/* Doc Actions Bar */}
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              {currentDoc ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Docs attached
                </span>
              ) : (
                <span className="text-xs text-gray-400">No documentation uploaded</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {currentDoc && (
                <button
                  onClick={() => setShowDocViewer(!showDocViewer)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg
                             bg-white border border-gray-200 text-gray-600
                             hover:border-accent-400 hover:text-accent-700 transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {showDocViewer ? 'Hide Docs' : 'View Docs'}
                </button>
              )}
              <button
                onClick={() => docInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg
                           bg-accent-600 text-white hover:bg-accent-700
                           shadow-sm hover:shadow-md transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {currentDoc ? 'Replace Docs' : 'Upload Docs'}
              </button>
              <input
                ref={docInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt,.md,.pptx"
                onChange={handleDocUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Doc Viewer */}
          {showDocViewer && currentDoc && (
            <div className="mb-4 card p-4 animate-slide-up">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-accent-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{currentDoc.name}</p>
                    <p className="text-[10px] text-gray-400 uppercase">Model Documentation</p>
                  </div>
                </div>
                <a
                  href={currentDoc.url}
                  download={currentDoc.name}
                  className="text-xs font-semibold text-accent-600 hover:text-accent-700"
                >
                  Download ↓
                </a>
              </div>
              {currentDoc.type === 'application/pdf' ? (
                <iframe
                  src={currentDoc.url}
                  title="Documentation"
                  className="w-full h-80 rounded-lg border border-gray-100"
                />
              ) : (
                <div className="w-full p-4 bg-gray-50 rounded-lg border border-gray-100 text-sm text-gray-600 text-center">
                  <p>Preview not available for this file type.</p>
                  <p className="text-xs text-gray-400 mt-1">Click "Download" to view the full document.</p>
                </div>
              )}
            </div>
          )}

          {/* Model Component */}
          <div className="animate-fade-in">
            <ActiveComponent />
          </div>
        </div>
      </div>
    </section>
  );
}
