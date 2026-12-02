import React, { useState } from 'react';
import { EMERGENCY } from '../config/content.js';
import { CLINICS, REGIONS, LAST_CHECKED, telHref, mapsHref } from '../config/contacts.js';
import { Card } from './ui/Card.jsx';

/**
 * ClinicDirectory - Penang vet clinic list grouped by region with Open-late filter,
 * tel: dialer buttons, and Google Maps directions links.
 */
export function ClinicDirectory() {
  const [lateOnly, setLateOnly] = useState(false);

  const visibleClinics = lateOnly
    ? CLINICS.filter((clinic) => clinic.openLate)
    : CLINICS;

  const checkedNotice = LAST_CHECKED
    ? EMERGENCY.lastChecked.replace('{date}', LAST_CHECKED)
    : EMERGENCY.notChecked;

  return (
    <section className="space-y-3.5 pt-1" aria-label={EMERGENCY.clinicsTitle}>
      {/* Section Heading & Call-Ahead Notice */}
      <div className="space-y-2">
        <h3 className="font-extrabold text-base sm:text-lg text-cocoa flex items-center gap-1.5">
          <span aria-hidden="true">🏥</span>
          <span>{EMERGENCY.clinicsTitle}</span>
        </h3>

        <div className="p-3 rounded-2xl bg-ginger/20 border border-ginger/50 space-y-1 text-xs font-semibold text-cocoa leading-relaxed">
          <p className="font-bold">{EMERGENCY.callAhead}</p>
          <p className="text-cocoa/75 italic">{checkedNotice}</p>
        </div>

        {/* Open-Late Filter Toggle (>= 48px touch target) */}
        <button
          type="button"
          role="switch"
          aria-checked={lateOnly}
          onClick={() => setLateOnly((prev) => !prev)}
          className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl border-2 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-extrabold transition-colors ${
            lateOnly
              ? 'bg-sage/25 border-sage text-cocoa shadow-xs'
              : 'bg-white/90 border-cocoa/20 text-cocoa hover:bg-white'
          }`}
        >
          <span>🌙 {EMERGENCY.showLateOnly}</span>
          <span
            aria-hidden="true"
            className={`w-10 h-6 rounded-full p-0.5 flex items-center transition-colors shrink-0 ${
              lateOnly ? 'bg-sage justify-end' : 'bg-cocoa/20 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
          </span>
        </button>
      </div>

      {/* Grouped Clinic Cards by Region (Penang Island first) */}
      <div className="space-y-4">
        {REGIONS.map((region) => {
          const regionClinics = visibleClinics.filter((c) => c.region === region.id);
          if (regionClinics.length === 0) return null;

          return (
            <div key={region.id} className="space-y-2.5">
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-cocoa/80 px-1 pt-1 border-b border-cocoa/10 pb-1">
                {region.label}
              </h4>

              <div className="space-y-2.5">
                {regionClinics.map((clinic) => (
                  <Card
                    key={clinic.id}
                    data-clinic-card={clinic.id}
                    className="p-3.5 bg-white/90 border border-cocoa/15 space-y-2.5 min-w-0"
                  >
                    {/* Clinic Name + Open Late Badge */}
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="font-extrabold text-sm text-cocoa leading-snug">
                        {clinic.name}
                      </h5>
                      {clinic.openLate && (
                        <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-sage/30 border border-sage/60 text-[11px] font-extrabold text-cocoa whitespace-nowrap">
                          {EMERGENCY.openLate}
                        </span>
                      )}
                    </div>

                    {/* Optional Note */}
                    {clinic.note && (
                      <p className="text-xs font-bold text-cocoa bg-pink/20 border border-pink/40 px-2.5 py-1 rounded-xl inline-block leading-snug">
                        {clinic.note}
                      </p>
                    )}

                    {/* Opening Hours */}
                    <div className="space-y-0.5 text-xs font-semibold text-cocoa/90 leading-snug">
                      {clinic.hours.map((line, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <span aria-hidden="true" className="shrink-0">🕒</span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>

                    {/* Address */}
                    <p className="text-xs text-cocoa/80 leading-relaxed break-words">
                      📍 {clinic.address}
                    </p>

                    {/* Call Buttons (one >=48px button per phone) & Directions Link */}
                    <div className="space-y-2 pt-0.5">
                      {clinic.phones.map((phone) => (
                        <a
                          key={phone}
                          href={telHref(phone)}
                          target="_top"
                          className="w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-sage/30 hover:bg-sage/45 active:scale-[0.99] motion-reduce:transform-none border border-cocoa/15 shadow-xs flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold text-cocoa transition"
                        >
                          <span aria-hidden="true">📞</span>
                          <span>{EMERGENCY.call} {phone}</span>
                        </a>
                      ))}

                      <a
                        href={mapsHref(clinic.name, clinic.address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-cream hover:bg-white active:scale-[0.99] motion-reduce:transform-none border-2 border-cocoa/20 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-cocoa transition"
                      >
                        <span aria-hidden="true">🗺️</span>
                        <span>{EMERGENCY.directions}</span>
                      </a>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
