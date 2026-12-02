import React from 'react';
import { Modal } from './ui/Modal.jsx';
import { Card } from './ui/Card.jsx';
import { ClinicDirectory } from './ClinicDirectory.jsx';
import { EMERGENCY, CH6 } from '../config/content.js';
import { CONTACTS, CLINICS, telHref } from '../config/contacts.js';

export function EmergencyModal({ isOpen, onClose }) {
  const hasShelter = Object.values(CONTACTS.shelter).some(Boolean);
  const hasEmergencyVet = Object.values(CONTACTS.emergencyVet).some(Boolean);
  const hasPrimaryBlocks = hasShelter || hasEmergencyVet;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`🚨 ${EMERGENCY.title}`}
      headerClassName="bg-pink py-4 border-b-2 border-cocoa/15"
      titleClassName="text-xl font-extrabold"
    >
      <div className="space-y-4 text-cocoa">
        {/* 1. Lead Alert */}
        <div className="p-3.5 bg-pink/25 border-2 border-pink rounded-2xl text-sm sm:text-base font-extrabold leading-snug">
          {EMERGENCY.lead}
        </div>

        {/* 2. Immediate Urgent Signs */}
        <Card className="bg-white/90 border-2 border-pink/45 space-y-3">
          <h3 className="font-extrabold text-sm sm:text-base text-cocoa flex items-center gap-1.5 leading-snug">
            <span aria-hidden="true">⚠️</span>
            <span>{CH6.emergencyCard.title}</span>
          </h3>
          <ul className="space-y-2 text-sm">
            {CH6.emergencyCard.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-pink/15 border border-pink/30"
              >
                <span className="text-base select-none shrink-0" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="font-bold leading-snug">{item.text}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* 3. Advice List */}
        <Card className="bg-white/90 border border-cocoa/15 space-y-2">
          <h3 className="font-extrabold text-sm sm:text-base text-cocoa">
            {CH6.emergencyCard.adviceTitle}
          </h3>
          <ul className="list-disc list-inside space-y-1.5 text-sm font-medium text-cocoa/90">
            {CH6.emergencyCard.advice.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </Card>

        {/* 4. Never Warning */}
        <div className="p-3.5 bg-ginger/25 border-2 border-ginger/55 rounded-2xl text-xs sm:text-sm font-extrabold text-cocoa leading-relaxed">
          ⚠️ {CH6.emergencyCard.never}
        </div>

        {/* 5. Educational Disclaimer */}
        <p className="text-xs text-cocoa/65 text-center italic leading-relaxed">
          {CH6.emergencyCard.disclaimer}
        </p>

        {/* 6. Shelter / 24-Hour Emergency Vet Block (shown ONLY when configured) */}
        {hasPrimaryBlocks && (
          <Card className="bg-white/90 border border-cocoa/15 space-y-3">
            <h3 className="font-extrabold text-sm sm:text-base text-cocoa">
              {EMERGENCY.contactsTitle}
            </h3>
            <div className="space-y-3 text-sm">
              {hasShelter && (
                <div className="p-3 bg-cream/60 rounded-xl border border-cocoa/10 space-y-1.5">
                  {CONTACTS.shelter.name && <div className="font-extrabold">{CONTACTS.shelter.name}</div>}
                  {CONTACTS.shelter.phone && (
                    <div>
                      <a href={telHref(CONTACTS.shelter.phone)} target="_top" className="text-cocoa font-bold underline">
                        📞 {CONTACTS.shelter.phone}
                      </a>
                    </div>
                  )}
                  {CONTACTS.shelter.email && (
                    <div>
                      <a href={`mailto:${CONTACTS.shelter.email}`} target="_top" className="text-cocoa font-bold underline">
                        ✉️ {CONTACTS.shelter.email}
                      </a>
                    </div>
                  )}
                  {CONTACTS.shelter.website && (
                    <div>
                      <a href={CONTACTS.shelter.website} target="_blank" rel="noopener noreferrer" className="text-cocoa font-bold underline">
                        🌐 {CONTACTS.shelter.website}
                      </a>
                    </div>
                  )}
                  {CONTACTS.shelter.address && <div className="text-xs text-cocoa/75">{CONTACTS.shelter.address}</div>}
                </div>
              )}

              {hasEmergencyVet && (
                <div className="p-3 bg-pink/15 rounded-xl border border-pink/35 space-y-1.5">
                  {CONTACTS.emergencyVet.name && <div className="font-extrabold">{CONTACTS.emergencyVet.name}</div>}
                  {CONTACTS.emergencyVet.phone && (
                    <div>
                      <a href={telHref(CONTACTS.emergencyVet.phone)} target="_top" className="text-cocoa font-bold underline">
                        📞 {CONTACTS.emergencyVet.phone}
                      </a>
                    </div>
                  )}
                  {CONTACTS.emergencyVet.hours && <div className="text-xs font-semibold text-cocoa/85">🕒 {CONTACTS.emergencyVet.hours}</div>}
                  {CONTACTS.emergencyVet.address && <div className="text-xs text-cocoa/75">{CONTACTS.emergencyVet.address}</div>}
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Fallback if neither primary blocks nor clinics exist */}
        {!hasPrimaryBlocks && CLINICS.length === 0 && (
          <Card className="bg-white/90 border border-cocoa/15">
            <p className="text-sm font-medium text-cocoa/80 italic leading-relaxed">
              {EMERGENCY.notConfigured}
            </p>
          </Card>
        )}

        {/* 7. Penang Vet Clinic Directory */}
        {CLINICS.length > 0 && <ClinicDirectory key={isOpen ? 'open' : 'closed'} />}
      </div>
    </Modal>
  );
}
