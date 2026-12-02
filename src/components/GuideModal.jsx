import React, { useState, useEffect } from 'react';
import { Modal } from './ui/Modal.jsx';
import { Card } from './ui/Card.jsx';
import { DevCredit } from './ui/DevCredit.jsx';
import { GUIDE, UI, CREDITS } from '../config/content.js';
import { CONTENT_REVIEW_NOTICE } from '../config/medical.js';

export function GuideModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [openSectionId, setOpenSectionId] = useState(null);

  // Reset search query when modal closes so reopening shows all 16 sections
  useEffect(() => {
    if (!isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredSections = normalizedQuery
    ? GUIDE.sections.filter(
        (section) =>
          section.title.toLowerCase().includes(normalizedQuery) ||
          section.points.some((point) => point.toLowerCase().includes(normalizedQuery))
      )
    : GUIDE.sections;

  const toggleSection = (id) => {
    setOpenSectionId((prev) => (prev === id ? null : id));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={GUIDE.title}
      className="h-[90dvh]"
    >
      <div className="space-y-3.5 text-cocoa">
        {/* Search Input */}
        <div className="relative">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={GUIDE.searchPlaceholder}
            aria-label={GUIDE.searchPlaceholder}
            className="w-full min-h-[48px] pl-4 pr-11 py-2.5 rounded-2xl bg-white/90 border-2 border-cocoa/20 focus:border-sage focus:ring-2 focus:ring-sage/25 text-sm sm:text-base font-semibold text-cocoa placeholder:text-cocoa/50 outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={UI.close}
              className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-xl text-cocoa/70 hover:text-cocoa hover:bg-cocoa/10 text-sm font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Accordion Sections or Empty State */}
        {filteredSections.length === 0 ? (
          <Card className="py-8 px-4 text-center bg-white/70 border-cocoa/15">
            <p className="text-sm font-bold text-cocoa/80">{GUIDE.noResults}</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {filteredSections.map((section) => {
              const isExpanded = openSectionId === section.id;
              const panelId = `guide-panel-${section.id}`;

              return (
                <div
                  key={section.id}
                  className="rounded-2xl bg-white/85 border border-cocoa/15 shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleSection(section.id)}
                    className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white active:bg-cream/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cocoa/40"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl select-none shrink-0" aria-hidden="true">
                        {section.emoji}
                      </span>
                      <span className="font-bold text-sm sm:text-base text-cocoa leading-snug">
                        {section.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-xs font-extrabold text-cocoa/60 shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
                        isExpanded ? 'rotate-180' : 'rotate-0'
                      }`}
                    >
                      ▼
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      id={panelId}
                      className="px-4 pb-4 pt-1 border-t border-cocoa/10 bg-cream/45"
                    >
                      <ul className="space-y-2 pt-2">
                        {section.points.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm font-medium text-cocoa/95 leading-relaxed"
                          >
                            <span className="text-sage font-black shrink-0" aria-hidden="true">
                              •
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Medical Review & Optional Music Credits Footer */}
        <footer className="pt-2 border-t border-cocoa/10 space-y-1">
          {typeof CREDITS?.music === 'string' && CREDITS.music.trim() !== '' && (
            <p className="text-[11px] text-cocoa/65 text-center leading-relaxed">
              {CREDITS.music.trim()}
            </p>
          )}
          <p className="text-[11px] text-cocoa/65 text-center italic leading-relaxed">
            {CONTENT_REVIEW_NOTICE}
          </p>
          <DevCredit />
        </footer>
      </div>
    </Modal>
  );
}
