import React, { useState } from 'react';
import { CH5, UI } from '../../config/content.js';
import Kitten from '../../cat/Kitten.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { play } from '../../audio/sfx.js';

const LESSON_GROUPS = [
  [0, 1, 2],
  [3, 4],
  [5, 6],
];

/**
 * VetClinicScene - Light blue vet room, exam table, friendly vet silhouette (no brand),
 * grown kitten on the table, and CH5.vaccine.lessons shown 2-3 at a time with "Next".
 */
export default function VetClinicScene({ kittenSize = 138, onComplete }) {
  const [pageIndex, setPageIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);

  const lessons = CH5.vaccine.lessons || [];
  const totalPages = LESSON_GROUPS.length;
  const currentIndices = LESSON_GROUPS[pageIndex] || LESSON_GROUPS[0];

  const handleNext = () => {
    if (isFinishing) return;
    play('pop');
    if (pageIndex < totalPages - 1) {
      setPageIndex((p) => p + 1);
    } else {
      setIsFinishing(true);
      onComplete?.();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3">
      {/* Vet Clinic Backdrop + Kitten on Exam Table */}
      <div
        className="relative w-full aspect-[16/11] rounded-3xl border-3 border-cocoa/20 shadow-md overflow-hidden bg-[#DCECF8]"
        aria-label="Veterinary clinic exam room"
      >
        <svg viewBox="0 0 360 248" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="360" height="175" fill="#DCECF8" />
          <rect x="0" y="150" width="360" height="25" fill="#C6DFF1" />
          <line x1="0" y1="150" x2="360" y2="150" stroke="#51453D" strokeWidth="2" opacity="0.2" />

          {/* Generic Cat-Care Poster (paw + heart, no brand) */}
          <g transform="translate(34, 24)">
            <rect x="0" y="0" width="66" height="82" rx="10" fill="#F7F1E5" stroke="#51453D" strokeWidth="2.5" />
            <circle cx="33" cy="34" r="16" fill="#DDA5AF" opacity="0.35" />
            <ellipse cx="33" cy="38" rx="7" ry="5.5" fill="#51453D" />
            <circle cx="24" cy="29" r="3" fill="#51453D" />
            <circle cx="30" cy="26" r="3" fill="#51453D" />
            <circle cx="36" cy="26" r="3" fill="#51453D" />
            <circle cx="42" cy="29" r="3" fill="#51453D" />
            <line x1="16" y1="60" x2="50" y2="60" stroke="#8FAF98" strokeWidth="3" strokeLinecap="round" />
            <line x1="20" y1="69" x2="46" y2="69" stroke="#91AEC6" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Friendly Vet Silhouette */}
          <g transform="translate(212, 22)">
            <circle cx="52" cy="40" r="24" fill="#F3D9C4" stroke="#51453D" strokeWidth="3" />
            <circle cx="70" cy="22" r="11" fill="#6D584B" stroke="#51453D" strokeWidth="2.5" />
            <path d="M 28 38 C 28 18, 74 14, 76 38 C 66 28, 42 28, 28 38 Z" fill="#6D584B" stroke="#51453D" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 41 40 Q 45 36 49 40" fill="none" stroke="#51453D" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M 56 40 Q 60 36 64 40" fill="none" stroke="#51453D" strokeWidth="2.3" strokeLinecap="round" />
            <path d="M 47 49 Q 52 54 58 49" fill="none" stroke="#51453D" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="38" cy="45" r="3.5" fill="#DDA5AF" opacity="0.65" />
            <circle cx="66" cy="45" r="3.5" fill="#DDA5AF" opacity="0.65" />
            <path d="M 16 154 C 18 86, 32 68, 52 68 C 72 68, 86 86, 88 154 Z" fill="#8FAF98" stroke="#51453D" strokeWidth="3" strokeLinejoin="round" />
            <path d="M 16 154 C 18 92, 28 72, 42 70 L 46 154 Z" fill="#F7F1E5" stroke="#51453D" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 88 154 C 86 92, 76 72, 62 70 L 58 154 Z" fill="#F7F1E5" stroke="#51453D" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 38 70 C 36 96, 46 106, 52 106 C 58 106, 68 96, 66 70" fill="none" stroke="#51453D" strokeWidth="3" strokeLinecap="round" />
            <circle cx="52" cy="112" r="5.5" fill="#E9AE72" stroke="#51453D" strokeWidth="2.2" />
          </g>

          {/* Exam Table */}
          <rect x="48" y="186" width="16" height="62" fill="#CDB9A4" stroke="#51453D" strokeWidth="3" />
          <rect x="296" y="186" width="16" height="62" fill="#CDB9A4" stroke="#51453D" strokeWidth="3" />
          <rect x="24" y="172" width="312" height="18" rx="8" fill="#F7F1E5" stroke="#51453D" strokeWidth="3.2" />
          <rect x="68" y="166" width="148" height="8" rx="4" fill="#DDA5AF" stroke="#51453D" strokeWidth="2.2" />
        </svg>

        {/* Grown Kitten on exam table (drawn in front of objects) */}
        <div
          className="absolute z-10 flex items-center justify-center"
          style={{ left: '40%', bottom: '24%', transform: 'translateX(-50%)' }}
        >
          <Kitten behavior="idle" size={kittenSize} />
        </div>
      </div>

      {/* Compact Swipe-Free Lesson Cards (2-3 at a time) */}
      <Card className="p-4 bg-white/95 border-2 border-sky/40 shadow-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {LESSON_GROUPS.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all ${
                  idx === pageIndex ? 'w-6 bg-sky' : idx < pageIndex ? 'w-2 bg-sage' : 'w-2 bg-cocoa/20'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-extrabold text-cocoa/60">
            {(CH5.pageCounter || '{n} of {total}')
              .replace('{n}', pageIndex + 1)
              .replace('{total}', totalPages)}
          </span>
        </div>

        <div key={pageIndex} className="space-y-2 animate-fade-in">
          {currentIndices.map((lessonIdx) => (
            <div key={lessonIdx} className="p-3 rounded-2xl bg-cream/70 border border-cocoa/10 flex items-start gap-2.5">
              <span className="text-base select-none shrink-0">🩺</span>
              <p className="text-xs sm:text-sm font-semibold text-cocoa leading-relaxed">{lessons[lessonIdx]}</p>
            </div>
          ))}
        </div>

        <Button
          variant="primary"
          disabled={isFinishing}
          onClick={handleNext}
          className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
        >
          {UI.next}
        </Button>
      </Card>
    </div>
  );
}
