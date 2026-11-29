import React from 'react';

export default function DevPlayground() {
  return (
    <div className="min-h-screen bg-cream text-cocoa p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">🛠️ Dev Playground</h1>
      <p className="text-sm text-cocoa/70">
        Developer testing playground. Activated with <code className="bg-cocoa/10 px-1 rounded">?dev=1</code> in the URL.
      </p>
    </div>
  );
}
