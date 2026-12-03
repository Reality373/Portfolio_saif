/**
 * Popup text for the city. `building` lines state facts taken from `lib/projects.ts`;
 * `people` lines are residents' small talk. Edit freely, but keep facts true.
 */
interface Chatter {
  building: string[];
  people: string[];
}

export const PROJECT_CHATTER: Record<string, Chatter> = {
  'can-firewall': {
    building: [
      'Checking every CAN frame before it crosses',
      'Gate 1 blocked all 654,896 RPM-spoof frames in replay',
      'Paper accepted at IEEE ICTBIG 2026',
      'Worst gate cost seen: 14.2 µs',
    ],
    people: ['Did that frame have the right ID?', 'No spoofing past this gate. Mostly.', 'The brakes feel safer already.'],
  },
  fiberopticcalc: {
    building: ['6.29K installs on Google Play', 'Calculating optical power budgets', '4.6★ on Google Play', 'Now with a Pro web portal'],
    people: ['How many splitters is too many?', 'My link budget checks out!', 'I can see the fibre from here.'],
  },
  'abhyuday-dbw': {
    building: [
      '1st place: Autonomous Emergency Braking, aBAJA 2026',
      'Throttle, brake and steering by wire',
      '6.2 m halt on a 6.0 m target',
    ],
    people: ['Did you see that braking?', 'No steering column needed!', 'Mind the buggy!'],
  },
  'cyo-image-search': {
    building: ['Searching photos in plain language', 'Runs fully local: no cloud upload', 'Pause and resume indexing any time'],
    people: ['Find me "dog on a beach".', 'My photos never leave home.', 'Say cheese!'],
  },
  'speed-demon': {
    building: ['Four Rust solvers, standard library only', 'Ingest: 32 s in Python, 24 ms here', 'Counting every byte of memory'],
    people: ['Blink and you missed it.', 'Zero dependencies? Brave.', 'SIMD go brrr.'],
  },
  lockedin: {
    building: ['Your wallpaper counts down to your goal', '30 procedural wallpaper themes', 'Still in development'],
    people: ['How many days left?', 'Tick, tock.', 'I should get back to work.'],
  },
  billstudio: {
    building: ['GST invoices, even offline', 'Money stored as whole paise', 'Still in development'],
    people: ['Can you print me a receipt?', 'No network? No problem.', 'That is a long bill.'],
  },
  'dum-biryani': {
    building: ['Twelve chapters of Hyderabadi dum biryani', 'Every drag also works by keyboard', 'Do not open the lid yet'],
    people: ['Something smells amazing.', 'Is it ready yet?', 'Save me a plate!'],
  },
  pact: {
    building: ['Turning saved reels into things you do', 'Early build: capture works first'],
    people: ['I saved 300 reels. Oops.', 'Today I will actually do one.', 'Popcorn first.'],
  },
  suraksha360: {
    building: ['Watching devices for threats', 'Team project with a mobile companion app', 'Auditing system security'],
    people: ['Is my antivirus on?', 'Halt! Who goes there?', 'The radar never sleeps.'],
  },
  cottonx: {
    building: ['Four agents, one chat', 'Built at the Devclash Pune hackathon', 'Each agent holds its own wallet'],
    people: ['Which agent has my wallet?', 'The robots are talking again.', 'Deployed on testnet, I hope.'],
  },
  'expert-advisors': {
    building: ['Trading systems for MetaTrader 5', 'From Pine Script to MQL5'],
    people: ['Green candle! Green candle!', 'Not financial advice.', 'Close the basket!'],
  },
  chainpilot: {
    building: ['On-chain agents from plain language', 'Team hackathon build, April 2026'],
    people: ['Buy if it drops five percent?', 'Cleared for take-off.', 'Autopilot, with an override.'],
  },
  'floating-translator': {
    building: ['Designed to translate on screen, offline', 'Planned: Alt+T to translate', 'Work in progress'],
    people: ['नमस्ते!', '¿Qué dice?', 'Bonjour!', 'Offline is the plan!'],
  },
};

export const DISTRICT_CHATTER: Record<string, string[]> = {
  houses: ['Nice day for a walk.', 'Have you seen the blimp?', 'Try picking up a car.'],
  midrise: ['Late for stand-up again.', 'It builds on my machine.', 'Coffee first.'],
  downtown: ['Big city, small bugs.', 'Ship it on Friday? No.', 'So many windows.'],
  park: ['Touching grass. Highly recommended.', 'The ducks are on break.'],
  plaza: ['Meet me by the fountain.', 'Every road leads to a project.'],
  sports: ['Goal!', 'That was offside.'],
};

export const CAR_LINES = ['Beep beep!', 'Hey, put me down!', 'Wheee!', 'I know a shortcut.', 'Checking my mirrors.'];
export const BUGGY_LINES = ['AEB: obstacle! Braking.', 'Stopped. 6.2 m on a 6.0 m target.'];
export const BLIMP_LINES = ['saifx.space, now boarding', 'You found the blimp!'];
