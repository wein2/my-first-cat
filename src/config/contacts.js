// =============================================================================
// SHELTER & EMERGENCY CONTACTS — to be filled in by the shelter.
// Leave a value as null to hide it. Never invent contact details.
// When every value is null, the UI shows EMERGENCY.notConfigured from content.js.
// =============================================================================

export const CONTACTS = {
  shelter: {
    name: null,      // e.g. 'Happy Paws Rescue'
    phone: null,     // e.g. '+65 0000 0000'
    email: null,
    website: null,
    address: null,
  },
  emergencyVet: {
    name: null,
    phone: null,
    address: null,
    hours: null,     // e.g. '24 hours'
  },
};

export const hasAnyContact = () =>
  Object.values(CONTACTS).some((group) => Object.values(group).some((v) => v));
