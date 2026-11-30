interface EditorialSummary {
  question: string;
  approach: string;
}

// Summaries of the documented work in lib/projects.ts, without additional claims.
export const projectEditorial: Record<string, EditorialSummary> = {
  'can-firewall': {
    question: 'How do you reject malicious vehicle messages without missing a real-time deadline?',
    approach: 'I paired a deterministic policy gate with an on-device anomaly detector, measured both on hardware against the time budget, and made the anomaly gate opt-in when the replays showed it cost more delivery than it added in blocking.',
  },
  fiberopticcalc: {
    question: 'How do you bring optical network calculations and map-based planning into a field engineer’s pocket?',
    approach: 'I built a native Android application around a recursive power-budget engine, geospatial network design, and atomic persistence, then shipped billing and cloud services around the core tools.',
  },
  'abhyuday-dbw': {
    question: 'How do you turn perception into coordinated steering, braking, and throttle control?',
    approach: 'Across two competition seasons, I led the development of a distributed three-ECU system, connecting embedded control, CAN communication, and Jetson compute through hardware bring-up and field debugging.',
  },
  'cyo-image-search': {
    question: 'What if you could find a personal photo by describing it, while keeping the entire search on your own machine?',
    approach: 'I combined image classification, object detection, and text extraction in a local vector index, resolving contradictory tags and packaging the pipeline for GPU-aware deployment.',
  },
};
