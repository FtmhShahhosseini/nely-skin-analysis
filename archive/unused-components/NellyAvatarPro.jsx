export default function NellyAvatarPro({ mood = 'happy', size = 'large' }) {
  const sizeClasses = {
    large: 'w-40 h-40',
    medium: 'w-28 h-28',
    small: 'w-24 h-24',
  };

  // Different moods with expressions
  const moods = {
    happy: {
      mouthPath: 'M 35 55 Q 50 65 65 55',
      eyeLeftY: 38,
      eyeRightY: 38,
      eyebrowRotate: -5,
      glowColor: '#E84393',
    },
    thinking: {
      mouthPath: 'M 35 58 L 65 58',
      eyeLeftY: 36,
      eyeRightY: 40,
      eyebrowRotate: 15,
      glowColor: '#A78BFA',
    },
    caring: {
      mouthPath: 'M 35 60 Q 50 68 65 60',
      eyeLeftY: 40,
      eyeRightY: 40,
      eyebrowRotate: -10,
      glowColor: '#EC4899',
    },
    excited: {
      mouthPath: 'M 35 50 Q 50 70 65 50',
      eyeLeftY: 34,
      eyeRightY: 34,
      eyebrowRotate: -15,
      glowColor: '#F472B6',
    },
  };

  const currentMood = moods[mood] || moods.happy;

  return (
    <div className={`flex justify-center items-center ${sizeClasses[size]}`}>
      <div className="relative w-full h-full">
        {/* Animated Glow Background */}
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-40 animate-pulse"
          style={{ backgroundColor: currentMood.glowColor }}
        />

        {/* Main SVG */}
        <svg
          viewBox="0 0 100 120"
          className="w-full h-full drop-shadow-2xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FFD6E8', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#FFC0D9', stopOpacity: 1 }} />
            </linearGradient>

            <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#9D5BD2', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#7C3AED', stopOpacity: 1 }} />
            </linearGradient>

            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity="0.2" />
            </filter>

            <filter id="highlight">
              <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
            </filter>
          </defs>

          {/* Hair Back */}
          <ellipse cx="50" cy="25" rx="28" ry="22" fill="url(#hairGradient)" filter="url(#shadow)" />

          {/* Face */}
          <circle cx="50" cy="55" r="32" fill="url(#skinGradient)" filter="url(#shadow)" />

          {/* Ears */}
          <ellipse cx="18" cy="50" rx="10" ry="14" fill="url(#skinGradient)" />
          <ellipse cx="82" cy="50" rx="10" ry="14" fill="url(#skinGradient)" />
          <ellipse cx="18" cy="52" rx="6" ry="10" fill="#FFB6D9" />
          <ellipse cx="82" cy="52" rx="6" ry="10" fill="#FFB6D9" />

          {/* Hair Front */}
          <path
            d="M 22 35 Q 20 25 50 15 Q 80 25 78 35 Z"
            fill="url(#hairGradient)"
            filter="url(#shadow)"
          />

          {/* Left Eye White */}
          <circle cx="38" cy={currentMood.eyeLeftY} r="10" fill="white" />
          {/* Left Eye Iris */}
          <circle cx="38" cy={currentMood.eyeLeftY} r="7" fill={currentMood.glowColor} />
          {/* Left Eye Pupil */}
          <circle cx="38" cy={currentMood.eyeLeftY + 1} r="4" fill="#1a1a1a" />
          {/* Left Eye Shine */}
          <circle cx="40" cy={currentMood.eyeLeftY - 2} r="2" fill="white" filter="url(#highlight)" />

          {/* Right Eye White */}
          <circle cx="62" cy={currentMood.eyeRightY} r="10" fill="white" />
          {/* Right Eye Iris */}
          <circle cx="62" cy={currentMood.eyeRightY} r="7" fill={currentMood.glowColor} />
          {/* Right Eye Pupil */}
          <circle cx="62" cy={currentMood.eyeRightY + 1} r="4" fill="#1a1a1a" />
          {/* Right Eye Shine */}
          <circle cx="64" cy={currentMood.eyeRightY - 2} r="2" fill="white" filter="url(#highlight)" />

          {/* Eyebrows */}
          <path
            d="M 28 32 Q 38 28 48 30"
            stroke={currentMood.glowColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            style={{
              transform: `rotate(${currentMood.eyebrowRotate}deg)`,
              transformOrigin: '38px 30px',
              transition: 'all 0.3s ease',
            }}
          />
          <path
            d="M 72 30 Q 62 28 52 30"
            stroke={currentMood.glowColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            style={{
              transform: `rotate(${-currentMood.eyebrowRotate}deg)`,
              transformOrigin: '62px 30px',
              transition: 'all 0.3s ease',
            }}
          />

          {/* Nose */}
          <line
            x1="50"
            y1="45"
            x2="50"
            y2="55"
            stroke="#FFB6D9"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Mouth */}
          <path
            d={currentMood.mouthPath}
            stroke={currentMood.glowColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            style={{ transition: 'all 0.3s ease' }}
          />

          {/* Blush Left */}
          <circle cx="20" cy="58" r="8" fill="#FFB6D9" opacity="0.7" />
          {/* Blush Right */}
          <circle cx="80" cy="58" r="8" fill="#FFB6D9" opacity="0.7" />

          {/* Hair Accessory - Bow */}
          <g transform="translate(50, 18)">
            <circle cx="-10" cy="0" r="8" fill={currentMood.glowColor} />
            <circle cx="10" cy="0" r="8" fill={currentMood.glowColor} />
            <circle cx="0" cy="0" r="6" fill="white" />
            <ellipse cx="0" cy="0" rx="3" ry="4" fill={currentMood.glowColor} />
          </g>

          {/* Sparkles Around */}
          <g opacity="0.8">
            <circle cx="12" cy="30" r="2.5" fill={currentMood.glowColor} />
            <circle cx="88" cy="35" r="2" fill={currentMood.glowColor} />
            <circle cx="20" cy="85" r="1.5" fill={currentMood.glowColor} opacity="0.6" />
            <circle cx="80" cy="90" r="2" fill={currentMood.glowColor} opacity="0.6" />
          </g>
        </svg>

        {/* Floating Animation */}
        <style>{`
          @keyframes float-nelly {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
        `}</style>
        <div
          className="absolute inset-0"
          style={{
            animation: 'float-nelly 3s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}
