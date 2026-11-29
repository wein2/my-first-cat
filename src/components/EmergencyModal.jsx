import React from 'react';
import { Modal } from './ui/Modal.jsx';
import { Card } from './ui/Card.jsx';
import { EMERGENCY, CH6, UI } from '../config/content.js';
import { CONTACTS, hasAnyContact } from '../config/contacts.js';

export function EmergencyModal({ isOpen, onClose }) {
  const anyContact = hasAnyContact();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`🚨 ${EMERGENCY.title}`}>
      <div className="space-y-4 text-cocoa">
        {/* Lead Alert */}
        <div className="p-3 bg-pink/25 border border-pink rounded-2xl text-sm sm:text-base font-bold">
          {EMERGENCY.lead}
        </div>

        {/* Immediate Signs Card */}
        <Card className="bg-white/80 border-pink/30 space-y-3">
          <h3 className="font-extrabold text-sm sm:text-base text-cocoa flex items-center gap-1.5">
            <span>⚠️</span> {CH6.emergencyCard.title}
          </h3>
          <ul className="space-y-2 text-sm">
            {CH6.emergencyCard.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-base select-none">{item.emoji}</span>
                <span className="font-medium">{item.text}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Advice Section */}
        <Card className="space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-cocoa">
            {CH6.emergencyCard.adviceTitle}
          </h3>
          <ul className="list-disc list-inside space-y-1 text-sm font-medium text-cocoa/90">
            {CH6.emergencyCard.advice.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </Card>

        {/* Never Warning */}
        <div className="p-3 bg-ginger/20 border border-ginger/40 rounded-2xl text-xs sm:text-sm font-bold text-cocoa">
          {CH6.emergencyCard.never}
        </div>

        {/* Contacts Section */}
        <Card className="space-y-2">
          <h3 className="font-bold text-sm sm:text-base text-cocoa">
            {EMERGENCY.contactsTitle}
          </h3>
          {!anyContact ? (
            <p className="text-sm font-medium text-cocoa/80 italic bg-cocoa/5 p-3 rounded-xl border border-cocoa/10">
              {EMERGENCY.notConfigured}
            </p>
          ) : (
            <div className="space-y-3 text-sm">
              {/* Shelter */}
              {(CONTACTS.shelter.name || CONTACTS.shelter.phone || CONTACTS.shelter.email) && (
                <div className="p-2.5 bg-white/50 rounded-xl space-y-1">
                  <div className="font-bold">{CONTACTS.shelter.name || 'Shelter'}</div>
                  {CONTACTS.shelter.phone && (
                    <div>
                      <a href={`tel:${CONTACTS.shelter.phone}`} className="text-sage font-bold underline">
                        📞 {CONTACTS.shelter.phone}
                      </a>
                    </div>
                  )}
                  {CONTACTS.shelter.email && (
                    <div>
                      <a href={`mailto:${CONTACTS.shelter.email}`} className="text-sage font-bold underline">
                        ✉️ {CONTACTS.shelter.email}
                      </a>
                    </div>
                  )}
                  {CONTACTS.shelter.address && <div className="text-xs text-cocoa/70">{CONTACTS.shelter.address}</div>}
                </div>
              )}

              {/* Emergency Vet */}
              {(CONTACTS.emergencyVet.name || CONTACTS.emergencyVet.phone) && (
                <div className="p-2.5 bg-white/50 rounded-xl space-y-1">
                  <div className="font-bold">{CONTACTS.emergencyVet.name || 'Emergency Vet'}</div>
                  {CONTACTS.emergencyVet.phone && (
                    <div>
                      <a href={`tel:${CONTACTS.emergencyVet.phone}`} className="text-pink font-bold underline">
                        📞 {CONTACTS.emergencyVet.phone}
                      </a>
                    </div>
                  )}
                  {CONTACTS.emergencyVet.hours && <div className="text-xs text-cocoa/80">🕒 {CONTACTS.emergencyVet.hours}</div>}
                  {CONTACTS.emergencyVet.address && <div className="text-xs text-cocoa/70">{CONTACTS.emergencyVet.address}</div>}
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Disclaimer */}
        <p className="text-xs text-cocoa/60 text-center italic">
          {CH6.emergencyCard.disclaimer}
        </p>
      </div>
    </Modal>
  );
}
