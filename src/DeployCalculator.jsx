import { useState, useEffect } from 'react';

function DeployCalculator() {
  const [filesChanged, setFilesChanged] = useState(5);
  const [linesAdded, setLinesAdded] = useState(100);
  const [hoursSinceLastDeploy, setHoursSinceLastDeploy] = useState(24);
  const [isFridayAfternoon, setIsFridayAfternoon] = useState(false);
  const [riskScore, setRiskScore] = useState(0);

  useEffect(() => {
    calculateRiskScore();
  }, [filesChanged, linesAdded, hoursSinceLastDeploy, isFridayAfternoon]);

  const calculateRiskScore = () => {
    if (isFridayAfternoon) {
      setRiskScore(95 + Math.random() * 5);
      return;
    }

    let score = 0;
    score += Math.min(filesChanged * 2, 30);
    score += Math.min(linesAdded / 10, 40);

    if (hoursSinceLastDeploy < 1) {
      score += 25;
    } else if (hoursSinceLastDeploy > 168) {
      score += 20;
    } else {
      score += Math.max(0, 10 - hoursSinceLastDeploy / 24);
    }

    setRiskScore(Math.min(score, 100));
  };

  const getRiskColor = () => {
    if (isFridayAfternoon) return 'from-red-500 to-rose-600';
    if (riskScore < 30) return 'from-green-400 to-emerald-500';
    if (riskScore < 60) return 'from-yellow-400 to-amber-500';
    return 'from-red-500 to-rose-600';
  };

  const getRiskLabel = () => {
    if (isFridayAfternoon) return "It's Friday... but hey, YOLO! 🚀";
    if (riskScore < 30) return 'Deploy with Confidence! 🟢';
    if (riskScore < 60) return 'Proceed with Caution 🟡';
    return 'Maybe Wait Until Monday? 🔴';
  };

  const getRiskEmoji = () => {
    if (isFridayAfternoon) return '🍻';
    if (riskScore < 30) return '✅';
    if (riskScore < 60) return '⚠️';
    return '🚨';
  };

  const getAdviceColor = () => {
    if (isFridayAfternoon || riskScore >= 60) return '#fca5a5';
    if (riskScore < 30) return '#86efac';
    return '#fde68a';
  };

  const getAdviceText = () => {
    if (isFridayAfternoon) return 'Everyone knows Friday deployments are legendary... for all the wrong reasons!';
    if (riskScore < 30) return 'Green light! This looks like a safe deployment.';
    if (riskScore < 60) return 'Think twice, test thrice, then maybe deploy.';
    return 'High risk detected! Consider breaking this into smaller changes.';
  };

  return (
    <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col items-center">

      {/* Title */}
      <div className="text-center mb-8">
        <h1
          className="text-4xl sm:text-5xl font-bold mb-2 drop-shadow-lg"
          style={{
            background: 'linear-gradient(90deg,#86efac,#22c55e)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Should I Deploy? 🤔
        </h1>
        <p style={{ color: '#6b7280' }}>The ultimate deployment risk calculator</p>
      </div>

      {/* Card */}
      <div
        className="w-full rounded-3xl shadow-2xl p-8"
        style={{
          background: 'linear-gradient(160deg, #0d1f14 0%, #091409 100%)',
          border: '1px solid rgba(74,222,128,0.15)',
          boxShadow: '0 0 0 1px rgba(74,222,128,0.1), 0 24px 48px rgba(0,0,0,0.6)',
        }}
      >
        {/* Sliders */}
        <div className="space-y-6 mb-8">

          {/* Files Changed */}
          <div>
            <label className="flex justify-between text-sm font-semibold mb-2" style={{ color: '#d1fae5' }}>
              <span>Files Changed</span>
              <span style={{ color: '#4ade80' }}>{filesChanged}</span>
            </label>
            <input
              type="range" min="1" max="50" value={filesChanged}
              onChange={(e) => setFilesChanged(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
              style={{ background: `linear-gradient(to right, #4ade80 0%, #4ade80 ${(filesChanged / 50) * 100}%, rgba(74,222,128,0.15) ${(filesChanged / 50) * 100}%, rgba(74,222,128,0.15) 100%)` }}
            />
          </div>

          {/* Lines Added */}
          <div>
            <label className="flex justify-between text-sm font-semibold mb-2" style={{ color: '#d1fae5' }}>
              <span>Lines Added</span>
              <span style={{ color: '#86efac' }}>{linesAdded}</span>
            </label>
            <input
              type="range" min="10" max="1000" step="10" value={linesAdded}
              onChange={(e) => setLinesAdded(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
              style={{ background: `linear-gradient(to right, #86efac 0%, #86efac ${((linesAdded - 10) / 990) * 100}%, rgba(74,222,128,0.15) ${((linesAdded - 10) / 990) * 100}%, rgba(74,222,128,0.15) 100%)` }}
            />
          </div>

          {/* Hours Since Last Deploy */}
          <div>
            <label className="flex justify-between text-sm font-semibold mb-2" style={{ color: '#d1fae5' }}>
              <span>Hours Since Last Deploy</span>
              <span style={{ color: '#6ee7b7' }}>{hoursSinceLastDeploy}h</span>
            </label>
            <input
              type="range" min="0" max="336" step="1" value={hoursSinceLastDeploy}
              onChange={(e) => setHoursSinceLastDeploy(Number(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer slider"
              style={{ background: `linear-gradient(to right, #6ee7b7 0%, #6ee7b7 ${(hoursSinceLastDeploy / 336) * 100}%, rgba(74,222,128,0.15) ${(hoursSinceLastDeploy / 336) * 100}%, rgba(74,222,128,0.15) 100%)` }}
            />
          </div>

          {/* Friday Checkbox */}
          <div
            className="flex items-center gap-3 p-4 rounded-xl cursor-pointer select-none transition-all duration-200"
            style={{
              background: isFridayAfternoon ? 'rgba(239,68,68,0.1)' : 'rgba(74,222,128,0.05)',
              border: `1.5px solid ${isFridayAfternoon ? 'rgba(239,68,68,0.4)' : 'rgba(74,222,128,0.15)'}`,
            }}
            onClick={() => setIsFridayAfternoon(v => !v)}
          >
            <div
              className="flex-shrink-0 flex items-center justify-center rounded"
              style={{
                width: 20, height: 20,
                background: isFridayAfternoon ? '#ef4444' : 'rgba(255,255,255,0.08)',
                border: `2px solid ${isFridayAfternoon ? '#ef4444' : 'rgba(255,255,255,0.2)'}`,
              }}
            >
              {isFridayAfternoon && (
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                  <path d="M1 5l3.5 3.5L11 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <span className="text-sm font-semibold" style={{ color: isFridayAfternoon ? '#fca5a5' : '#9ca3af' }}>
              Is it Friday after 3pm? 🕒
            </span>
          </div>
        </div>

        {/* Risk Score Display */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: isFridayAfternoon
              ? 'linear-gradient(135deg,rgba(239,68,68,0.12),rgba(220,38,38,0.08))'
              : riskScore < 30
              ? 'linear-gradient(135deg,rgba(74,222,128,0.1),rgba(34,197,94,0.06))'
              : riskScore < 60
              ? 'linear-gradient(135deg,rgba(251,191,36,0.1),rgba(245,158,11,0.06))'
              : 'linear-gradient(135deg,rgba(239,68,68,0.12),rgba(220,38,38,0.08))',
            border: `1px solid ${isFridayAfternoon || riskScore >= 60 ? 'rgba(239,68,68,0.25)' : riskScore < 30 ? 'rgba(74,222,128,0.25)' : 'rgba(251,191,36,0.25)'}`,
          }}
        >
          <div className="text-center mb-4">
            <div className="text-6xl mb-2" style={{ animation: 'bounceSlow 2s ease-in-out infinite' }}>
              {getRiskEmoji()}
            </div>
            <h2 className="text-3xl font-bold mb-1" style={{ color: '#e5e7eb' }}>
              Risk Score: {Math.round(riskScore)}
            </h2>
            <p className="text-lg font-semibold" style={{ color: isFridayAfternoon || riskScore >= 60 ? '#fca5a5' : riskScore < 30 ? '#4ade80' : '#fbbf24' }}>
              {getRiskLabel()}
            </p>
          </div>

          {/* Risk Bar */}
          <div className="relative h-7 rounded-full overflow-hidden mb-4" style={{ background: 'rgba(0,0,0,0.35)' }}>
            <div
              className={`h-full bg-gradient-to-r ${getRiskColor()} flex items-center justify-end pr-3 transition-all duration-700 ease-out`}
              style={{ width: `${Math.max(riskScore, 5)}%` }}
            >
              <span className="text-white font-bold text-xs drop-shadow">
                {Math.round(riskScore)}%
              </span>
            </div>
          </div>

          {/* Advice */}
          <p className="text-center text-sm font-medium" style={{ color: getAdviceColor() }}>
            {getAdviceText()}
          </p>
        </div>
      </div>

      {/* Footer */}
      <p className="text-center mt-5 text-xs" style={{ color: '#374151' }}>
        Remember: With great power comes great responsibility 🕷️
      </p>

      <style>{`
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #22c55e, #15803d);
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(0,0,0,0.4);
          transition: transform 0.15s;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #22c55e, #15803d);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 10px rgba(0,0,0,0.4);
          transition: transform 0.15s;
        }

        .slider::-moz-range-thumb:hover {
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
}

export default DeployCalculator;
