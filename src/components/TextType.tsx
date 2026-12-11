import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export interface TextTypeProps {
  text: string[];
  typingSpeed?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  deleteMode?: 'backspace' | 'clear';
  typeEffect?: 'none' | 'fade';
  mistakes?: number;
  cursorStyle?: 'underscore' | 'bar' | 'block';
  cursorGlide?: boolean;
  showCursor?: boolean;
  cursorColor?: string;
  prefixColor?: string;
  cursorBlinkDuration?: number;
  cursorCharacter?: string;
  prefix?: string;
  className?: string;
  textClassName?: string;
}

export default function TextType({
  text,
  typingSpeed = 75,
  pauseDuration = 1500,
  deletingSpeed = 50,
  deleteMode = 'backspace',
  cursorStyle = 'underscore',
  cursorGlide = true,
  showCursor = true,
  cursorColor = 'currentColor',
  prefixColor = 'currentColor',
  cursorBlinkDuration = 0.5,
  cursorCharacter = '_',
  prefix = '',
  className = '',
  textClassName = '',
}: TextTypeProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');

  useEffect(() => {
    if (!text.length) return;
    const currentPhrase = text[phraseIndex % text.length];
    let timer = 0;

    if (phase === 'typing') {
      if (displayed.length < currentPhrase.length) {
        timer = window.setTimeout(() => {
          setDisplayed(currentPhrase.slice(0, displayed.length + 1));
        }, typingSpeed);
      } else {
        timer = window.setTimeout(() => {
          setPhase('pausing');
        }, 40);
      }
    } else if (phase === 'pausing') {
      timer = window.setTimeout(() => {
        setPhase('deleting');
      }, pauseDuration);
    } else if (phase === 'deleting') {
      if (deleteMode === 'clear') {
        timer = window.setTimeout(() => {
          setDisplayed('');
          setPhraseIndex((prev) => (prev + 1) % text.length);
          setPhase('typing');
        }, deletingSpeed);
      } else if (displayed.length > 0) {
        timer = window.setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, deletingSpeed);
      } else {
        timer = window.setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % text.length);
          setPhase('typing');
        }, 260);
      }
    }

    return () => window.clearTimeout(timer);
  }, [
    displayed,
    phase,
    phraseIndex,
    text,
    typingSpeed,
    pauseDuration,
    deletingSpeed,
    deleteMode,
  ]);

  const resolvedCursor =
    cursorCharacter ||
    (cursorStyle === 'bar' ? '|' : cursorStyle === 'block' ? '█' : '_');

  return (
    <span className={`inline-flex flex-wrap items-baseline ${className}`}>
      {prefix && (
        <span style={{ color: prefixColor }} className="mr-1.5 font-black">
          {prefix}
        </span>
      )}
      <span className={textClassName}>{displayed}</span>
      {showCursor && (
        <motion.span
          aria-hidden="true"
          layout={cursorGlide}
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            opacity: {
              repeat: Infinity,
              duration: cursorBlinkDuration * 2,
              times: [0, 0.48, 0.52, 1],
              ease: 'linear',
            },
            layout: { duration: 0.08, ease: 'easeOut' },
          }}
          style={{ color: cursorColor }}
          className="ml-0.5 inline-block font-black"
        >
          {resolvedCursor}
        </motion.span>
      )}
    </span>
  );
}
