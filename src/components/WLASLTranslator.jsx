import { useState, useRef } from 'react';

const MOCK_SIGNS = ['Hello', 'Thank You', 'Please', 'Yes', 'No', 'Friend', 'Help', 'Love', 'Sorry', 'Good Morning'];

export default function WLASLTranslator() {
  const [videoFile, setVideoFile] = useState(null);
  const [videoURL, setVideoURL] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef(null);

  const processVideo = (file) => {
    if (!file) return;
    setVideoFile(file);
    setVideoURL(URL.createObjectURL(file));
    setResult(null);
    setIsLoading(true);

    setTimeout(() => {
      const sign = MOCK_SIGNS[Math.floor(Math.random() * MOCK_SIGNS.length)];
      const confidence = Math.round(75 + Math.random() * 20);
      setResult({ sign, confidence });
      setIsLoading(false);
    }, 2000);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) processVideo(file);
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) processVideo(file);
  };

  const handleRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      // Simulate a recorded clip
      setIsLoading(true);
      setVideoURL(null);
      setTimeout(() => {
        const sign = MOCK_SIGNS[Math.floor(Math.random() * MOCK_SIGNS.length)];
        const confidence = Math.round(75 + Math.random() * 20);
        setResult({ sign, confidence });
        setIsLoading(false);
      }, 2000);
    } else {
      setIsRecording(true);
      setResult(null);
      setVideoURL(null);
    }
  };

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-base">WLASL Translator</h3>
          <p className="text-xs text-gray-400">Group GA 27: Kalash, Aditya P., Aditya S.</p>
        </div>
      </div>

      {/* Input Area */}
      <div className="space-y-3">
        {/* Drag and Drop Zone */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200
            ${isDragging ? 'border-violet-400 bg-violet-50' : 'border-gray-200 hover:border-violet-300 bg-gray-50 hover:bg-violet-50/50'}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <svg className="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-sm font-medium text-gray-600">Drop a video file here</p>
          <p className="text-xs text-gray-400 mt-1">or click to browse (.mp4)</p>
        </div>

        {/* Record Button */}
        <button
          onClick={handleRecordToggle}
          className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200
            ${isRecording
              ? 'bg-red-500 text-white hover:bg-red-600 animate-pulse'
              : 'bg-violet-600 text-white hover:bg-violet-700 shadow-md hover:shadow-lg'
            }`}
        >
          {isRecording ? (
            <>
              <span className="w-3 h-3 rounded-full bg-white animate-pulse" />
              Stop Recording
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Record Webcam
            </>
          )}
        </button>
      </div>

      {/* Video Preview */}
      {videoURL && (
        <div className="mt-4 rounded-xl overflow-hidden bg-black">
          <video src={videoURL} controls className="w-full max-h-48 object-contain" />
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="mt-5 flex items-center justify-center gap-3 py-6">
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-2 h-8 bg-violet-400 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.15}s`, height: `${16 + Math.random() * 16}px` }}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-violet-600">Analyzing frames...</span>
        </div>
      )}

      {/* Result */}
      {result && !isLoading && (
        <div className="mt-5 animate-slide-up">
          <div className="bg-violet-50 border border-violet-200 rounded-xl p-5 text-center">
            <span className="text-xs font-semibold text-violet-500 uppercase tracking-wider">Translated Sign</span>
            <div className="mt-2 text-4xl font-extrabold text-violet-700">
              {result.sign}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <div className="w-24 h-2 bg-violet-100 rounded-full overflow-hidden">
                <div className="h-full bg-violet-500 rounded-full" style={{ width: `${result.confidence}%` }} />
              </div>
              <span className="text-xs font-bold text-violet-500">{result.confidence}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
