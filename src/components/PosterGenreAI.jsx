import { useState, useRef } from 'react';

const MOCK_GENRES = [
  ['Action', 'Sci-Fi'],
  ['Drama', 'Thriller'],
  ['Comedy', 'Romance'],
  ['Horror', 'Mystery'],
  ['Animation', 'Family'],
  ['Action', 'Adventure'],
  ['Sci-Fi', 'Drama'],
  ['Thriller', 'Crime'],
  ['Fantasy', 'Adventure'],
];

const GENRE_COLORS = {
  Action: 'bg-red-100 text-red-700',
  'Sci-Fi': 'bg-blue-100 text-blue-700',
  Drama: 'bg-purple-100 text-purple-700',
  Thriller: 'bg-gray-800 text-gray-100',
  Comedy: 'bg-yellow-100 text-yellow-700',
  Romance: 'bg-pink-100 text-pink-700',
  Horror: 'bg-gray-700 text-gray-100',
  Mystery: 'bg-indigo-100 text-indigo-700',
  Animation: 'bg-orange-100 text-orange-700',
  Family: 'bg-emerald-100 text-emerald-700',
  Adventure: 'bg-amber-100 text-amber-700',
  Crime: 'bg-slate-200 text-slate-700',
  Fantasy: 'bg-violet-100 text-violet-700',
};

export default function PosterGenreAI() {
  const [imageURL, setImageURL] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const processImage = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setImageURL(url);
    setIsScanning(true);
    setResult(null);

    setTimeout(() => {
      const genres = MOCK_GENRES[Math.floor(Math.random() * MOCK_GENRES.length)];
      const confidences = genres.map(() => Math.round(60 + Math.random() * 35));
      setResult({ genres, confidences });
      setIsScanning(false);
    }, 1500);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processImage(e.dataTransfer.files[0]);
  };

  const handleFileSelect = (e) => {
    processImage(e.target.files[0]);
  };

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-base">Poster-to-Genre AI</h3>
          <p className="text-xs text-gray-400">Group GA 27: Kalash, Aditya P., Aditya S.</p>
        </div>
      </div>

      {/* Drop Zone / Preview */}
      {!imageURL ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200
            ${isDragging ? 'border-amber-400 bg-amber-50' : 'border-gray-200 hover:border-amber-300 bg-gray-50 hover:bg-amber-50/50'}`}
        >
          <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-sm font-medium text-gray-600">Drop a movie poster here</p>
          <p className="text-xs text-gray-400 mt-1">or click to upload an image</p>
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden">
          <img src={imageURL} alt="Uploaded poster" className="w-full max-h-64 object-contain bg-gray-900 rounded-xl" />

          {/* Scanning Overlay */}
          {isScanning && (
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center rounded-xl">
              <div className="absolute inset-x-0 h-1 bg-amber-400 animate-bounce opacity-80 shadow-lg shadow-amber-400/50" 
                   style={{ top: '50%' }} />
              <div className="bg-black/60 backdrop-blur-sm rounded-lg px-4 py-2 mt-16">
                <span className="text-sm font-medium text-amber-300 flex items-center gap-2">
                  <div className="spinner" style={{ borderTopColor: '#fbbf24', width: '16px', height: '16px', borderWidth: '2px' }} />
                  Scanning poster...
                </span>
              </div>
            </div>
          )}

          {/* Change Image Button */}
          {!isScanning && (
            <button
              onClick={() => { setImageURL(null); setResult(null); }}
              className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-black/50 text-white flex items-center justify-center
                         hover:bg-black/70 transition-all text-sm"
            >
              ✕
            </button>
          )}
        </div>
      )}

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

      {/* Results */}
      {result && !isScanning && (
        <div className="mt-5 animate-slide-up">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Predicted Genres</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {result.genres.map((genre, i) => (
              <div
                key={genre}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold
                            ${GENRE_COLORS[genre] || 'bg-gray-100 text-gray-700'}`}
              >
                {genre}
                <span className="text-xs opacity-70">{result.confidences[i]}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
