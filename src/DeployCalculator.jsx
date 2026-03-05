import { useState } from 'react';

const FIELDS = [
  {
    key: 'filesChanged',
    label: 'Files Changed',
    icon: '🗂️',
    placeholder: '0',
    accent: '#818cf8',   // indigo
    glow: 'rgba(129,140,248,0.15)',
  },
  {
    key: 'linesAdded',
    label: 'Lines Added',
    icon: '📝',
    placeholder: '0',
    accent: '#34d399',   // emerald
    glow: 'rgba(52,211,153,0.15)',
  },
  {
    key: 'timeSinceLastDeploy',
    label: 'Hours Since Last Deploy',
    icon: '⏰',
    placeholder: '0',
    accent: '#f472b6',   // pink
    glow: 'rgba(244,114,182,0.15)',
  },
];

export default function DeployCalculator() {
  const [values, setValues] = useState({ filesChanged: '5', linesAdded: '100', timeSinceLastDeploy: '24' });
  const [focused, setFocused] = useState(null);
  const [isFridayAfternoon, setIsFridayAfternoon] = useState(false);
  const [riskScore, setRiskScore] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const set = (key, val) => setValues(v => ({ ...v, [key]: val }));

  const calculateRiskScore = () => {
    const { filesChanged, linesAdded, timeSinceLastDeploy } = values;
    if (!filesChanged && !linesAdded && !timeSinceLastDeploy && !isFridayAfternoon) {
      setShowResult(false);
      return;
    }
    setShowResult(true);

    if (isFridayAfternoon) {
      setRiskScore(95 + Math.floor(Math.random() * 6));
      return;
    }

    let score = 0;
    const files = parseInt(filesChanged) || 0;
    if (files > 0) score += Math.min(30, files * 2);

    const lines = parseInt(linesAdded) || 0;
    if (lines > 0) score += Math.min(40, lines / 10);

    const hours = parseInt(timeSinceLastDeploy) || 0;
    if (hours > 0) {
      if (hours < 1) score += 5;
      else if (hours < 24) score += 10;
      else if (hours < 168) score += 20;
      else score += 30;
    }

    setRiskScore(Math.min(100, Math.round(score)));
  };

  const riskTier = riskScore === null ? null : riskScore < 30 ? 'low' : riskScore < 60 ? 'mid' : 'high';

  const riskPalette = {
    low:  { bar: 'linear-gradient(90deg,#34d399,#059669)', badge: '#059669', msg: '✅ Looking good! Ship it!',       label: 'Low Risk' },
    mid:  { bar: 'linear-gradient(90deg,#fbbf24,#f97316)', badge: '#f97316', msg: '⚠️ Proceed with caution',        label: 'Medium Risk' },
    high: { bar: 'linear-gradient(90deg,#f87171,#dc2626)', badge: '#dc2626', msg: '🚨 Maybe wait until Monday...',   label: 'High Risk' },
  };

  const palette = riskTier ? riskPalette[riskTier] : null;
  const fridayMsg = "It's Friday... but hey, YOLO! 🚀";

  return (
    <div className="relative z-10 w-full max-w-xl px-3 sm:px-4 md:px-6">

      {/* Card */}
      <div
        className="rounded-2xl sm:rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #1a1a2e 0%, #13131f 100%)',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.07), 0 16px 40px rgba(0,0,0,0.7)',
        }}
      >
        {/* Top accent bar */}
        <div style={{ height: 3, background: 'linear-gradient(90deg,#818cf8,#a78bfa,#f472b6)' }} />

        <div className="p-4 sm:p-6 md:p-8">
          {/* Title */}
          <div className="mb-6 sm:mb-8 text-center">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl font-black mb-1 tracking-tight"
              style={{
                background: 'linear-gradient(90deg,#c4b5fd,#818cf8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Should I Deploy?
            </h1>
            <p className="text-xs sm:text-sm" style={{ color: '#4b5563' }}>
              The only deploy risk calculator you'll ever need
            </p>
          </div>

          {/* Input fields */}
          <div className="space-y-3 sm:space-y-4">
            {FIELDS.map(({ key, label, icon, placeholder, accent, glow }) => (
              <div key={key}>
                <label
                  className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-widest"
                  style={{ color: focused === key ? accent : '#6b7280' }}
                >
                  <span
                    className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-md text-xs sm:text-sm"
                    style={{ background: focused === key ? glow : 'rgba(255,255,255,0.05)' }}
                  >
                    {icon}
                  </span>
                  <span className="leading-none">{label}</span>
                </label>
                <div
                  className="rounded-lg sm:rounded-xl transition-all duration-200"
                  style={{
                    background: '#0f0f1a',
                    border: `1.5px solid ${focused === key ? accent : 'rgba(255,255,255,0.07)'}`,
                    boxShadow: focused === key ? `0 0 0 3px ${glow}` : 'none',
                  }}
                >
                  <input
                    type="number"
                    min="0"
                    value={values[key]}
                    onChange={(e) => set(key, e.target.value)}
                    onFocus={() => setFocused(key)}
                    onBlur={() => setFocused(null)}
                    placeholder={placeholder}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-transparent outline-none"
                    style={{ color: '#e5e7eb', fontSize: '16px' }}
                  />
                </div>
              </div>
            ))}

            {/* Friday toggle — pill style */}
            <div
              className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl cursor-pointer select-none transition-all duration-200"
              style={{
                background: isFridayAfternoon ? 'rgba(251,191,36,0.08)' : '#0f0f1a',
                border: `1.5px solid ${isFridayAfternoon ? '#fbbf24' : 'rgba(255,255,255,0.07)'}`,
              }}
              onClick={() => setIsFridayAfternoon(v => !v)}
            >
              <span className="flex items-center gap-2 sm:gap-3">
                <span
                  className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-md text-xs sm:text-sm"
                  style={{ background: isFridayAfternoon ? 'rgba(251,191,36,0.2)' : 'rgba(255,255,255,0.05)' }}
                >
                  🍺
                </span>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-widest leading-none" style={{ color: isFridayAfternoon ? '#fbbf24' : '#6b7280' }}>
                  Is it Friday after 3pm?
                </span>
              </span>
              {/* Toggle pill */}
              <div
                className="relative flex-shrink-0 rounded-full transition-all duration-300"
                style={{
                  width: 36, height: 20,
                  background: isFridayAfternoon ? '#fbbf24' : 'rgba(255,255,255,0.1)',
                }}
              >
                <div
                  className="absolute top-0.5 rounded-full transition-all duration-300"
                  style={{
                    width: 16, height: 16,
                    background: '#fff',
                    left: isFridayAfternoon ? 18 : 2,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
                  }}
                />
              </div>
            </div>

            {/* Button */}
            <button
              onClick={calculateRiskScore}
              className="w-full py-3 sm:py-4 rounded-lg sm:rounded-xl font-black text-white tracking-wide uppercase transition-all duration-200 active:scale-[0.98] text-sm sm:text-base"
              style={{
                letterSpacing: '0.08em',
                background: 'linear-gradient(135deg,#818cf8,#7c3aed)',
                boxShadow: '0 4px 28px rgba(124,58,237,0.45)',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 6px 36px rgba(124,58,237,0.65)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 28px rgba(124,58,237,0.45)'}
            >
              Calculate Risk 🎲
            </button>
          </div>

          {/* Result */}
          {showResult && riskScore !== null && palette && (
            <div className="mt-5 sm:mt-7 animate-fadeIn">
              {/* Divider */}
              <div className="mb-4 sm:mb-5" style={{ height: 1, background: 'rgba(255,255,255,0.06)' }} />

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 mb-3">
                <span className="text-xl sm:text-2xl font-black" style={{ color: '#e5e7eb' }}>
                  {riskScore}
                  <span className="text-xs sm:text-sm font-normal ml-1" style={{ color: '#4b5563' }}>/100</span>
                </span>
                <span
                  className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-wider self-start sm:self-auto"
                  style={{ background: `${palette.badge}22`, color: palette.badge, border: `1px solid ${palette.badge}55` }}
                >
                  {isFridayAfternoon ? 'Danger Zone' : palette.label}
                </span>
              </div>

              {/* Progress bar */}
              <div className="rounded-full overflow-hidden mb-3 sm:mb-4" style={{ height: 6, background: '#0f0f1a' }}>
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${riskScore}%`, background: isFridayAfternoon ? 'linear-gradient(90deg,#fbbf24,#f97316)' : palette.bar }}
                />
              </div>

              {/* Message card */}
              <div
                className="p-4 sm:p-5 rounded-xl sm:rounded-2xl text-center"
                style={{
                  background: isFridayAfternoon
                    ? 'linear-gradient(135deg,rgba(251,191,36,0.12),rgba(249,115,22,0.12))'
                    : `linear-gradient(135deg,${palette.badge}18,${palette.badge}08)`,
                  border: `1px solid ${isFridayAfternoon ? '#fbbf2440' : palette.badge + '33'}`,
                }}
              >
                <p className="text-base sm:text-lg md:text-xl font-extrabold" style={{ color: isFridayAfternoon ? '#fbbf24' : palette.badge }}>
                  {isFridayAfternoon ? fridayMsg : palette.msg}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <p className="text-center mt-4 sm:mt-5 px-2 text-[10px] sm:text-xs" style={{ color: '#374151' }}>
        For entertainment only — always test before deploying!
      </p>
    </div>
  );
}
