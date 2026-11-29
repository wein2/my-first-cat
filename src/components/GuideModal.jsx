import React from 'react';
import { Modal } from './ui/Modal.jsx';
import { Card } from './ui/Card.jsx';
import { GUIDE } from '../config/content.js';

export function GuideModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`📖 ${GUIDE.title}`}>
      <div className="space-y-3 text-cocoa">
        <p className="text-sm font-medium text-cocoa/80">
          Essential cat care reference guide topics:
        </p>

        <div className="space-y-2">
          {GUIDE.sections.map((section) => (
            <Card
              key={section.id}
              className="flex items-center gap-3 p-3 bg-white/70 hover:bg-white transition-colors"
            >
              <span className="text-2xl select-none">{section.emoji}</span>
              <div className="flex-1">
                <h3 className="font-bold text-sm sm:text-base text-cocoa">
                  {section.title}
                </h3>
                <span className="text-xs text-cocoa/60">
                  {section.points.length} tips
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Modal>
  );
}
