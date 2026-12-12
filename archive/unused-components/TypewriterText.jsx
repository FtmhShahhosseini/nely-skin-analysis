import { useState, useEffect } from 'react';

export default function TypewriterText({ 
  texts, 
  speed = 50, 
  pauseBetween = 800, 
  onComplete,
  skipOnClick = true 
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);

  useEffect(() => {
    if (isSkipped) {
      // نمایش کامل متن بدون انیمیشن
      setDisplayedText(texts.join('\n\n'));
      setIsComplete(true);
      if (onComplete) onComplete();
      return;
    }

    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let timeoutId;

    function typeNextChar() {
      if (currentTextIndex >= texts.length) {
        setIsComplete(true);
        if (onComplete) onComplete();
        return;
      }

      const currentText = texts[currentTextIndex];
      
      if (currentCharIndex < currentText.length) {
        setDisplayedText(prev => {
          const allPrevTexts = texts.slice(0, currentTextIndex).join('\n\n');
          const currentTypedText = currentText.slice(0, currentCharIndex + 1);
          return allPrevTexts + (allPrevTexts ? '\n\n' : '') + currentTypedText;
        });
        
        currentCharIndex++;
        timeoutId = setTimeout(typeNextChar, speed);
      } else {
        // پایان یک پاراگراف، مکث و رفتن به پاراگراف بعدی
        currentTextIndex++;
        currentCharIndex = 0;
        timeoutId = setTimeout(typeNextChar, pauseBetween);
      }
    }

    timeoutId = setTimeout(typeNextChar, 100);

    return () => clearTimeout(timeoutId);
  }, [texts, speed, pauseBetween, onComplete, isSkipped]);

  function handleSkip() {
    if (skipOnClick && !isComplete) {
      setIsSkipped(true);
    }
  }

  return (
    <div className="typewriter-container" onClick={handleSkip}>
      <div className="typewriter-text">
        {displayedText.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        {!isComplete && <span className="typewriter-cursor" />}
      </div>
      {skipOnClick && !isComplete && (
        <div style={{ 
          textAlign: 'center', 
          marginTop: '15px', 
          fontSize: '12px', 
          color: '#B8C5D6',
          cursor: 'pointer'
        }}>
          برای رد شدن کلیک کنید
        </div>
      )}
    </div>
  );
}
