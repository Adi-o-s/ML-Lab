import { useState } from 'react';

const API_URL = 'http://localhost:8000/predict';

const CHEST_PAIN_TYPES = [
  { value: 0, label: 'Typical Angina' },
  { value: 1, label: 'Atypical Angina' },
  { value: 2, label: 'Non-Anginal Pain' },
  { value: 3, label: 'Asymptomatic' },
];

const SLOPE_TYPES = [
  { value: 0, label: 'Upsloping' },
  { value: 1, label: 'Flat' },
  { value: 2, label: 'Downsloping' },
];

const THAL_TYPES = [
  { value: 1, label: 'Normal' },
  { value: 2, label: 'Fixed Defect' },
  { value: 3, label: 'Reversible Defect' },
];

const RESTECG_TYPES = [
  { value: 0, label: 'Normal' },
  { value: 1, label: 'ST-T Abnormality' },
  { value: 2, label: 'Left Ventricular Hypertrophy' },
];

const RISK_LEVELS = {
  low: { label: 'Low Risk', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', bar: 'bg-emerald-500', icon: '💚' },
  high: { label: 'High Risk', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', bar: 'bg-red-500', icon: '❤️‍🔥' },
};

export default function HeartDiseasePredictor() {
  const [form, setForm] = useState({
    age: 45,
    sex: 1,
    cp: 0,
    trestbps: 120,
    chol: 200,
    fbs: 0,
    restecg: 0,
    thalach: 150,
    exang: 0,
    oldpeak: 0.0,
    slope: 1,
    ca: 0,
    thal: 2,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const calculateRisk = async () => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      // data = { prediction: "High Risk" | "Low Risk", confidence: 87.5 }
      setResult({
        level: data.prediction === 'High Risk' ? 'high' : 'low',
        probability: data.confidence,
      });
    } catch (err) {
      setError(err.message || 'Failed to connect to the prediction server.');
    } finally {
      setIsLoading(false);
    }
  };

  const riskStyle = result ? RISK_LEVELS[result.level] : null;

  // Reusable input renderers
  const NumberInput = ({ label, field, min, max, step }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</label>
      <input
        type="number"
        min={min}
        max={max}
        step={step || 1}
        value={form[field]}
        onChange={(e) => handleChange(field, step ? parseFloat(e.target.value) || 0 : parseInt(e.target.value) || 0)}
        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700
                   focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
      />
    </div>
  );

  const SelectInput = ({ label, field, options }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</label>
      <select
        value={form[field]}
        onChange={(e) => handleChange(field, parseInt(e.target.value))}
        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700
                   focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );

  const ToggleInput = ({ label, field, onLabel, offLabel }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</label>
      <div className="flex gap-2">
        {[{ v: 0, l: offLabel || 'No' }, { v: 1, l: onLabel || 'Yes' }].map((opt) => (
          <button
            key={opt.v}
            type="button"
            onClick={() => handleChange(field, opt.v)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200
              ${form[field] === opt.v
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
          >
            {opt.l}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="card p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
          <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 text-base">Cardiac Risk Predictor</h3>
          <p className="text-xs text-gray-400">Group GA 27: Kalash, Aditya P., Aditya S.</p>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-4">
        {/* Row 1: Age + Sex */}
        <div className="grid grid-cols-2 gap-3">
          <NumberInput label="Age" field="age" min={18} max={100} />
          <ToggleInput label="Sex" field="sex" onLabel="Male" offLabel="Female" />
        </div>

        {/* Row 2: Chest Pain + Resting ECG */}
        <div className="grid grid-cols-2 gap-3">
          <SelectInput label="Chest Pain Type" field="cp" options={CHEST_PAIN_TYPES} />
          <SelectInput label="Resting ECG" field="restecg" options={RESTECG_TYPES} />
        </div>

        {/* Row 3: Resting BP slider */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-gray-600">Resting Blood Pressure</label>
            <span className="text-xs font-bold text-rose-500">{form.trestbps} mmHg</span>
          </div>
          <input
            type="range"
            min={80}
            max={200}
            value={form.trestbps}
            onChange={(e) => handleChange('trestbps', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer
                       [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5
                       [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full
                       [&::-webkit-slider-thumb]:bg-rose-500 [&::-webkit-slider-thumb]:shadow-md
                       [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1">
            <span>80</span>
            <span>Normal ≤120</span>
            <span>200</span>
          </div>
        </div>

        {/* Row 4: Cholesterol + Max Heart Rate */}
        <div className="grid grid-cols-2 gap-3">
          <NumberInput label="Cholesterol (mg/dL)" field="chol" min={100} max={600} />
          <NumberInput label="Max Heart Rate" field="thalach" min={60} max={220} />
        </div>

        {/* Row 5: Fasting Blood Sugar + Exercise Angina */}
        <div className="grid grid-cols-2 gap-3">
          <ToggleInput label="Fasting Blood Sugar > 120" field="fbs" />
          <ToggleInput label="Exercise Induced Angina" field="exang" />
        </div>

        {/* Row 6: ST Depression (Oldpeak) */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-gray-600">ST Depression (Oldpeak)</label>
            <span className="text-xs font-bold text-rose-500">{form.oldpeak.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={6}
            step={0.1}
            value={form.oldpeak}
            onChange={(e) => handleChange('oldpeak', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer
                       [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5
                       [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full
                       [&::-webkit-slider-thumb]:bg-rose-500 [&::-webkit-slider-thumb]:shadow-md
                       [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-gray-400 mt-1">
            <span>0</span>
            <span>6</span>
          </div>
        </div>

        {/* Row 7: Slope + Thal */}
        <div className="grid grid-cols-2 gap-3">
          <SelectInput label="ST Slope" field="slope" options={SLOPE_TYPES} />
          <SelectInput label="Thalassemia" field="thal" options={THAL_TYPES} />
        </div>

        {/* Row 8: Major Vessels */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Major Vessels Colored (0-3)</label>
          <div className="flex gap-2">
            {[0, 1, 2, 3].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => handleChange('ca', v)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200
                  ${form.ca === v
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={calculateRisk}
          disabled={isLoading}
          className="w-full py-3 bg-rose-600 text-white font-semibold text-sm rounded-xl
                     hover:bg-rose-700 shadow-md hover:shadow-lg transition-all duration-200
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <div className="spinner" style={{ borderTopColor: '#fff', width: '18px', height: '18px', borderWidth: '2px' }} />
              Analyzing metrics...
            </span>
          ) : (
            'Calculate Risk'
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-start gap-2">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <div>
            <p className="font-semibold">Connection Error</p>
            <p className="text-xs mt-0.5">{error}. Make sure the FastAPI server is running on port 8000.</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && !isLoading && (
        <div className="mt-5 animate-slide-up">
          <div className={`${riskStyle.bg} border ${riskStyle.border} rounded-xl p-5`}>
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'inherit' }}>
              Risk Assessment
            </span>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xl">{riskStyle.icon}</span>
              <span className={`text-2xl font-extrabold ${riskStyle.text}`}>{riskStyle.label}</span>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-medium ${riskStyle.text}`}>Confidence</span>
                <span className={`text-xs font-bold ${riskStyle.text}`}>{result.probability}%</span>
              </div>
              <div className="w-full h-2.5 bg-white/60 rounded-full overflow-hidden">
                <div className={`h-full ${riskStyle.bar} rounded-full transition-all duration-700`} style={{ width: `${result.probability}%` }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
