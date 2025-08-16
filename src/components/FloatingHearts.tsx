import { useEffect, useState } from 'react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; delay: string; size: string; emoji: string }>>([]);

  useEffect(() => {
    const heartEmojis = ['💖', '💕', '💗', '💝', '🌸', '🌺', '✨', '🦋', '💐', '🌹'];
    const heartElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      size: Math.random() > 0.5 ? 'text-3xl' : 'text-5xl',
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
    }));
    setHearts(heartElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute top-full floating-heart ${heart.size}`}
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: `${6 + Math.random() * 4}s`,
          }}
        >
          <div className="text-primary/30 gentle-pulse hover:scale-150 transition-transform duration-500">
            {heart.emoji}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;