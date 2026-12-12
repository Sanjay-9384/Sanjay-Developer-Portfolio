import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Cycles through role strings with a clean typing/deleting effect.
 * Falls back to the first static phrase when reduced motion is preferred.
 */
export function useTypewriter(words, typingSpeed = 75, deletingSpeed = 45, pauseMs = 1700) {
  const shouldReduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || !words || words.length === 0) {
      setText(words?.[0] || '');
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && text === currentWord) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return undefined;
    }

    const timer = setTimeout(
      () => {
        const nextLength = isDeleting ? text.length - 1 : text.length + 1;
        setText(currentWord.slice(0, nextLength));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs, shouldReduceMotion]);

  return { text, shouldReduceMotion };
}
