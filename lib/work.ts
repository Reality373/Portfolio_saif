export type StagedId = 'car' | 'can' | 'fiber' | 'cyo';
export type WorkId = StagedId | 'cottonx' | 'dum' | 'niwas' | 'suraksha360' | 'securescan' | 'wifi-tester' | 'nyayasetu' | 'speed-demon' | 'pact' | 'lockedin' | 'billstudio';
export interface Picture { src: string; width: number; height: number; alt: string; caption: string }
export interface Compare { before: Picture; after: Picture; label: string }
export type DemoId = 'gate' | 'budget' | 'find' | 'steer' | 'race' | 'times' | 'themes' | 'bills' | 'score' | 'links';
export interface Clip { src: string; poster: string; width: number; height: number; label: string; caption: string }
export interface Step { title: string; text: string; pictures?: Picture[]; layout?: 'one' | 'pair' | 'one scr' | 'pair scr'; clip?: Clip; demo?: DemoId }
export interface Project {
  id: WorkId; slug: string; name: string; line: string;
  stat?: { value: string; caption: string }; cover?: Picture; beside?: Picture[]; note?: string; still?: string;
  facts: { label: string; value: string }[]; problem: string; steps: Step[];
  results: { value: string; text: string }[]; learned?: string; links: { text: string; href: string }[];
}

const SIZE = {
  jetson: [1400, 1054],
  radar: [1000, 1328],
  startLine: [823, 1093],
  simAcc: [1000, 500],
  simLka: [1000, 468],
  canDark: [868, 1156],
  canCarrier: [720, 840],
  canScreen: [1382, 1014],
  canBench: [868, 1156],
  signal: [480, 907],
  loss: [600, 1222],
  map: [480, 922],
  fibBreak: [664, 1080],
  cyoApp: [1400, 640],
  a07: [978, 940],
  cotton: [1400, 780],
  cottonMap: [840, 1400],
  cottonChat: [318, 530],
  niwasVoice: [780, 1612],
  niwasForm: [780, 1612],
  niwasFamilies: [780, 1540],
  niwasGroups: [780, 1740],
  dumStove: [1200, 750],
  dumFry: [1200, 750],
  dumA: [1400, 866],
  boxJuly: [1167, 1400],
  boxSept: [1167, 1400],
  surakshaDash: [1156, 684],
  surakshaAlerts: [1156, 394],
  surakshaHome: [760, 1647],
  surakshaDevices: [760, 1647],
  surakshaDevice: [760, 1647],
  surakshaMap: [760, 1647],
  surakshaPhoneAlerts: [760, 1647],
  secureReport: [1100, 687],
  secureNot: [995, 380],
  wifiCover: [1400, 875],
  wifiBoard: [1371, 1400],
  nyayaHome: [1000, 625],
  nyayaSubmit: [782, 676],
  nyayaLedger: [1270, 370],
  pactNow: [760, 1650],
  pactLibrary: [760, 1650],
  pactInstall: [760, 1650],
  pactCapture: [760, 780],
  pactDeadline: [760, 1650],
  lockedAurora: [760, 1689],
  lockedPaper: [760, 1689],
  lockedDots: [760, 1689],
  billHome: [760, 1603],
  billBills: [760, 1603],
  billParties: [760, 1603],
  billInvoice: [760, 1603],
  billItems: [760, 1603],
  billQuote: [760, 1603],
  saif: [560, 700],
} as const;

function pic(key: keyof typeof SIZE, alt: string, caption = ''): Picture {
  const [width, height] = SIZE[key];
  return { src: `/work/${key}.webp`, width, height, alt, caption };
}

export const BOX: Compare = {
  before: pic('boxJuly', 'Control box in July 2025, full of loose wires', '26 July 2025'),
  after: pic('boxSept', 'Control box in September 2025, with one tidy board', '6 September 2025'),
  label: 'Compare the control box in July and September 2025',
};

// A waist-up cut-out with a transparent background, the bottom edge flat.
export const PORTRAIT = pic('saif', 'Saif, smiling, in a dark checked suit and a navy tie');

export const PROJECTS: Project[] = [
  {
    id: 'car',
    slug: 'drive-by-wire-race-car',
    name: 'Drive-by-wire race car',
    line: 'Steering, brakes and throttle run by computers, so the car can drive and stop itself.',
    stat: { value: '6.2\u00a0m', caption: 'away from the obstacle when it stopped itself. The target was 6\u00a0m.' },
    still: '/work/stillCar.webp',
    facts: [
      { label: 'Role', value: 'Head of drive-by-wire. Technical head in 2025, vice captain in 2026' },
      { label: 'Team', value: 'Team Abhyuday Racing' },
      { label: 'When', value: 'January 2025 to now, two competition seasons' },
      { label: 'Built with', value: 'NVIDIA Jetson Orin NX, FreeRTOS, CAN, AS5600 angle sensor' },
    ],
    problem: 'In a buggy like ours, a person normally moves the steering, brakes and throttle through mechanical links. A computer can’t use those. We replaced them with electronics, for the autonomous class of the BAJA student competition.',
    steps: [
      {
        title: 'Nobody in the seat',
        text: 'This is our 2025 car driving in the college courtyard. The seat is empty.',
        clip: {
          src: '/work/carDrive.mp4', poster: '/work/carDrive.webp', width: 848, height: 478,
          label: 'The race car drives across a paved courtyard with an empty seat',
          caption: 'The 2025 car in the college courtyard. No sound.',
        },
      },
      {
        title: 'One controller for each job',
        text: 'Throttle, braking and steering each got their own controller. I wrote much of the software that runs on them.',
        clip: {
          src: '/work/carHands.mp4', poster: '/work/carHands.webp', width: 424, height: 244,
          label: 'Seen from above, hands turn the steering handle and the front wheels turn with it',
          caption: 'The 2025 car seen from above the driver, with the control buttons and the front wheels.',
        },
        pictures: [
          pic('jetson', 'Gloved hands connecting a camera to the car’s main computer', 'Fitting the camera to the main computer, 2026 car.'),
        ],
      },
      {
        title: 'From a tangle to one board',
        text: 'In July 2025 the control box was loose wire between hobby boards. Six weeks later it was one soldered board with screw connectors.',
        pictures: [BOX.before, BOX.after],
        layout: 'pair',
      },
      {
        title: 'How it stops itself',
        text: 'The team’s radar software watches what is ahead and works out how long until the car would hit it. When that time gets too short, our brake controller applies the brakes. In the competition, the car drives at an obstacle at 30\u00a0km/h, give or take 3, and has to stop itself 6\u00a0m away.',
        pictures: [
          pic('radar', 'Laptop at dusk showing a round radar plot with two tracked objects', 'Radar tracking on the car, with emergency braking armed.'),
          pic('startLine', 'The race car from behind, warning lights on, under the start arch', 'The 2026 car at the start line of the competition.'),
        ],
        layout: 'pair',
      },
      {
        title: 'Curing the steering shake',
        text: 'The steering motor kept chattering around its target, because one small limit both started and stopped it. So we set two: start when it is more than 10 degrees off, stop once it is inside 5.',
        demo: 'steer',
      },
      {
        title: 'Also driven in simulation',
        text: 'For the 2025 competition, we also ran cruise control and lane keeping on a model of our car in a simulator.',
        layout: 'pair',
        pictures: [
          pic('simAcc', 'Simulated car following another car', 'Following the car ahead, 2025.'),
          pic('simLka', 'Simulated car keeping its lane', 'Keeping its lane, 2025.'),
        ],
      },
    ],
    results: [
      { value: '6.2\u00a0m', text: 'The gap left to the obstacle when the car stopped itself. The target was 6\u00a0m.' },
      { value: '100/100', text: 'Full marks in the Autonomous Emergency Braking event.' },
      { value: '1st place', text: 'Our team came first in Autonomous Emergency Braking at aBAJA 2026, and won the Manufacturing Excellence award.' },
      { value: 'About half', text: 'How much I helped cut from the cost of the drive-by-wire hardware.' },
    ],
    learned: 'A motor moving a loose linkage needs one limit to start and another to stop. Otherwise it keeps hunting.',
    links: [],
  },
  {
    id: 'can',
    slug: 'can-firewall',
    name: 'CAN Firewall',
    line: 'A small board that checks every message between a car’s computers and blocks the ones that break its rules.',
    stat: { value: '14.2\u00a0µs', caption: 'the longest check of one message, in millionths of a second' },
    still: '/work/stillCan.webp',
    facts: [
      { label: 'Role', value: 'Lead developer, and co-author of a paper presented at the IEEE ICTBIG 2026 conference' },
      { label: 'Team', value: 'Team project' },
      { label: 'When', value: 'August to December 2026' },
      { label: 'Built with', value: 'STM32F446RE chip, C, Python, Kvaser CAN adapter, Flask web dashboard' },
    ],
    problem: 'CAN is the network that connects a car’s computers. A message on it does not prove who sent it. So a hacked device can send fake messages to the engine, brakes or steering.',
    steps: [
      {
        title: 'A gate between networks',
        text: 'The firewall sits between an untrusted side of the network and the side with the engine, brakes and steering. It decides, message by message, what may cross.',
        layout: 'pair',
        pictures: [
          pic('canDark', 'Circuit board with red lights on and coloured wires plugged into it', 'The board with the STM32 chip.'),
          pic('canCarrier', 'Small perforated board holding four modules and twisted wires', 'The hand-wired board for the network connections.'),
        ],
      },
      {
        title: 'A rule check first',
        text: 'Fixed rules say which message types are allowed, how long each must be and how often it may arrive. At one stage almost all traffic in one direction was dropped, because both sides shared one timer. We gave each side its own.',
        demo: 'gate',
      },
      {
        title: 'A second check, off',
        text: 'A second check looks for unusual message contents and sudden bursts. On full hardware replays it did not block more overall, and it let fewer real messages through. So it is off by default.',
        pictures: [
          pic('canScreen', 'Firewall dashboard with counts of passed and blocked messages for both checks', 'A live view during an attack test, with both checks on.'),
        ],
      },
      {
        title: 'Testing on real hardware',
        text: 'I replayed recorded car traffic through the chip and counted what got through. These checks cannot reliably stop a fake that copies a real message type and its timing.',
        pictures: [
          pic('canBench', 'Laptop showing the firewall dashboard, wired to the circuit boards on a desk', 'The laptop, the adapter and the boards on the test desk.'),
        ],
      },
    ],
    results: [
      { value: '14.2\u00a0µs', text: 'The longest it took to check one message, with both checks on. A µs is a millionth of a second. Passing a message on, checks included, typically took 256\u00a0µs.' },
      { value: '654,896', text: 'Fake engine-speed messages in the replay test. The rule check blocked all of them. In the test with fake gear messages it blocked 97.57%.' },
      { value: 'Over 99.9%', text: 'Share of real messages the rule check let through, in each of the four replay tests.' },
    ],
    learned: 'A check has to earn its place in tests on the real hardware, judged by what it blocks and by what it lets through.',
    links: [],
  },
  {
    id: 'fiber',
    slug: 'fiberopticcalc',
    name: 'FiberOpticCalc',
    line: 'An Android app for planning fibre networks on a map, and knowing the signal will reach the end.',
    stat: { value: '6.29K', caption: 'installs on Google Play, rated 4.6 stars' },
    still: '/work/stillFiber.webp',
    facts: [
      { label: 'Role', value: 'Founder and sole developer' },
      { label: 'Team', value: 'Solo' },
      { label: 'When', value: 'Still in development' },
      { label: 'Built with', value: 'Kotlin, Jetpack Compose, Firebase, Google Play Billing, OpenStreetMap, Google Maps' },
    ],
    problem: 'A passive optical network carries light over fibre and splits it between many endpoints. Every split, joint and length of cable weakens the signal. Engineers need to know whether enough light will reach the far end.',
    steps: [
      {
        title: 'Will the light arrive?',
        text: 'Every split and every kilometre takes some light away. Sharing it between twice as many homes costs about as much as 8\u00a0km of extra cable. Change either one and see what is left.',
        demo: 'budget',
      },
      {
        title: 'Following the signal',
        text: 'The app follows the light through splitters, joints and cable to each endpoint. My first method could crash on very deep networks, so I rewrote it to work through the network step by step.',
        layout: 'pair scr',
        pictures: [
          pic('signal', 'App diagram of a transmitter feeding a splitter, with the light power at each', 'Light power at each point, in dBm.'),
          pic('loss', 'App table of signal loss for each splitter size', 'How much each splitter size takes away, in dB.'),
        ],
      },
      {
        title: 'Plans on a real map',
        text: 'Users lay out the network on a map and bend cable routes to follow streets. The app recalculates the distances as a route changes.',
        layout: 'one scr',
        pictures: [
          pic('map', 'Map with a chain of network devices joined by cable routes along roads', 'A network laid out along roads. Map © OpenStreetMap contributors'),
        ],
      },
      {
        title: 'Finding a broken cable',
        text: 'A test instrument called an OTDR measures how far away a break is. The app traces that distance along the route and drops a pin. It stops at splitters, where the reading cannot tell which branch is broken.',
        layout: 'one scr',
        pictures: [
          pic('fibBreak', 'App map with a red marker on a cable and a box for the measured distance', 'A break marked 1.25\u00a0km along the route. Map © OpenStreetMap contributors'),
        ],
      },
      {
        title: 'Keeping saved work safe',
        text: 'Fast edits could save out of order, and a sudden shutdown could leave a broken file. I made the app save one change at a time, and keep the last good copy until the new one is complete.',
      },
    ],
    results: [
      { value: '6.29K', text: 'Installs. All three figures here are from September 2026.' },
      { value: '4.6', text: 'Star rating on Google Play.' },
      { value: '2.29K', text: 'Active devices.' },
    ],
    learned: 'Keep the last good copy until the new one is fully written.',
    links: [
      { text: 'Open on Google Play', href: 'https://play.google.com/store/apps/details?id=com.reality.fiberopticcalc' },
      { text: 'Open the web portal', href: 'https://fiber.aurabyte.pro' },
    ],
  },
  {
    id: 'cyo',
    slug: 'cyo-image-search',
    name: 'CYO Image Search',
    line: 'Find your own photos by describing them. They never leave your computer.',
    stat: { value: '0\u00a0photos', caption: 'sent to the cloud' },
    still: '/work/stillCyo.webp',
    facts: [
      { label: 'Role', value: 'Sole developer' },
      { label: 'Team', value: 'Solo' },
      { label: 'When', value: 'January to September 2026' },
      { label: 'Built with', value: 'Python, FastAPI, CLIP, YOLOv8, EasyOCR, FAISS' },
    ],
    problem: 'Large photo collections are hard to search unless someone labels every picture. I wanted to search by description without uploading personal photos anywhere.',
    steps: [
      {
        title: 'Choosing what to search',
        text: 'You add folders of pictures, and the results of reading them go into an index kept on your own computer.',
        pictures: [
          pic('cyoApp', 'CYO Search settings page with a list of indexed folders and a tagging slider', 'The settings page: folders to index, and how strict tagging is.'),
        ],
      },
      {
        title: 'Reading each photo',
        text: 'One AI model describes the scene, another finds objects and a third reads text. Using three lets a search match meaning, things and words.',
        pictures: [
          pic('a07', 'Race car marked A07 with a driver in a helmet, side view', 'An example: our 2025 race car. One photo can hold a scene, objects and text, such as “A07”.'),
        ],
      },
      {
        title: 'Searching by description',
        text: 'You type what you remember. The app finds photos close in meaning and shows them in a web gallery.',
        demo: 'find',
      },
      {
        title: 'Catching a silent failure',
        text: 'A small repeatable test showed that the more accurate object mode had never run. The app had quietly used another model. I fixed that, and a fault where a mistaken document label wiped a photo’s other labels.',
      },
    ],
    results: [
      { value: '0.718', text: 'Share of expected labels found on a 13-image test, up from 0.603.' },
      { value: '1,121\u00a0MB', text: 'Peak graphics memory, down from 1,956\u00a0MB with identical tag results. The app now computes the label data once and reuses it.' },
    ],
    learned: 'A silent fallback hides broken features, so build a test before tuning.',
    links: [],
  },
  {
    id: 'niwas',
    slug: 'niwas',
    name: 'Niwas',
    line: 'Apps for running a gated housing society.',
    note: 'A demo with invented residents.',
    cover: pic('niwasVoice', 'Residents’ home screen with a society alert, quick actions and the voice button'),
    beside: [
      pic('niwasGroups', 'Management screen with complaints grouped by problem'),
      pic('niwasFamilies', 'Management screen with families waiting for approval'),
    ],
    facts: [
      { label: 'Role', value: 'Mobile app developer' },
      { label: 'Team', value: 'Built by a team of four' },
      { label: 'When', value: 'April 2026' },
      { label: 'Built with', value: 'React Native, Expo' },
    ],
    problem: 'Niwas is a set of apps for running a gated housing society, with one each for residents, management, security guards and staff. The pictures show a demo with invented residents.',
    steps: [
      {
        title: 'Asking by voice',
        text: 'I worked on the voice assistant in the residents’ app. You say what you need, and it opens the right screen.',
        pictures: [
          pic('niwasVoice', 'Residents’ home screen with the microphone on and the words “My kitchen tap is leaking”', 'The app hears a request. Demo with made-up data.'),
          pic('niwasForm', 'New complaint form with a category, title, details and photos', 'It opens the complaint form. The AI’s reply was scripted for this demo.'),
        ],
        layout: 'pair scr',
      },
      {
        title: 'Approving new families',
        text: 'I built the approval screen for new families. A family registers its flat, and management accepts or rejects the request in their app.',
        pictures: [
          pic('niwasFamilies', 'Management screen listing three families, each with Reject and Approve buttons', 'Families waiting for approval. Demo with made-up people.'),
        ],
        layout: 'one scr',
      },
      {
        title: 'Grouping similar complaints',
        text: 'I added a management screen that uses AI to group similar complaints, so repeats show up as one problem.',
        pictures: [
          pic('niwasGroups', 'Management screen showing three lift complaints grouped as one lift fault', 'Three reports of one lift fault, shown as one. Demo data, grouped by hand and not by the AI.'),
        ],
        layout: 'one scr',
      },
    ],
    results: [],
    links: [],
  },
  {
    id: 'suraksha360',
    slug: 'suraksha360',
    name: 'Suraksha360',
    line: 'A dashboard for keeping a group of Windows computers safe, with the phone app I built for it.',
    note: 'A demo with invented computers.',
    cover: pic('surakshaDevices', 'Phone app listing computers, each with its city, its state and a risk score bar', 'The list of computers. Demo with invented computers.'),
    beside: [
      pic('surakshaHome', 'Phone app dashboard with an average risk score, counts of computers and recent alerts', 'The dashboard. Demo with invented computers.'),
      pic('surakshaPhoneAlerts', 'Alert list with one critical, two high and one medium alert, each with a button to close or reopen it', 'The alerts. The attack counted here is a simulated one.'),
    ],
    facts: [
      { label: 'Role', value: 'Phone app and Windows check script' },
      { label: 'Team', value: 'Team of three' },
      { label: 'When', value: '19 to 22 February 2026' },
      { label: 'Built with', value: 'React Native, Expo, PowerShell, React, Supabase' },
    ],
    problem: 'Suraksha360 is a dashboard for watching over a group of Windows computers: how risky each one is and what needs fixing. Our team of three built it in four days. The phone pictures are a demo with invented computers.',
    steps: [
      {
        title: 'Every computer in one place',
        text: 'The web dashboard, the team’s work, gives each computer a risk score from 0 to 100. A higher score means more to fix.',
        pictures: [
          pic('surakshaDash', 'Security dashboard with an average risk score, counts of computers and open alerts', 'The team’s dashboard, May 2026, with some sample entries.'),
        ],
      },
      {
        title: 'Same view on your phone',
        text: 'I built the phone app from nothing, with sign-in, the list of computers, a map and the alerts. Each computer has its own page with a history.',
        layout: 'pair scr',
        pictures: [
          pic('surakshaDevice', 'Page for one computer with its state, risk score, place and a timeline of changes', 'One computer. The app run in a browser, with invented data.'),
          pic('surakshaMap', 'Map of western and southern India with a coloured marker for each computer', 'Every computer on a map, invented places. Map © OpenStreetMap contributors.'),
        ],
      },
      {
        title: 'A script that checks Windows',
        text: 'I wrote a script, a list of commands, that checks a computer’s safety settings and software. It sends the result to the dashboard, and the same check powers our SecureScan USB stick.',
        pictures: [
          pic('surakshaAlerts', 'Alert list with totals and one critical alert about a Windows safety setting switched off', 'The dashboard’s alert list, showing one finding. The totals include sample alerts.'),
        ],
      },
      {
        title: 'Sample alerts for practice',
        text: 'The team’s “Attack Simulator” page makes sample alerts, to show how the dashboard reacts. Nothing is attacked, and nothing is detected.',
      },
    ],
    results: [],
    links: [],
  },
  {
    id: 'speed-demon',
    slug: 'speed-demon',
    name: 'Speed Demon',
    line: 'A solo contest entry: four slow programs rewritten to run far faster.',
    facts: [
      { label: 'Role', value: 'Solo entry' },
      { label: 'When', value: '28 October to 2 November 2026' },
      { label: 'Built with', value: 'Rust and its standard library, Linux, Docker, Python test scripts' },
      { label: 'AI tools', value: 'Helped write the code: 50 of the 89 saved changes are co-written' },
    ],
    problem: 'Speed Demon 2026 was a contest to rewrite four slow programs so they give exactly the same answers, faster, with less memory and in less code. I entered alone, as team Roschefein.',
    steps: [
      {
        title: 'Same answer, much faster',
        text: 'Each program had to print exactly what a slow version in Python printed, to the last character. I wrote all four in Rust, a fast programming language. Here is the first, which reads a server log. The times here are best runs on the judges’ server, from the public board, not final results.',
        demo: 'race',
      },
      {
        title: 'Reading the log once',
        text: 'The first program counts requests in a server log, a website’s diary of visits. Reading that file once instead of twice took it from 70 to 26\u00a0ms, or thousandths of a second.',
        demo: 'times',
      },
      {
        title: 'Short lists for rare words',
        text: 'For search, a common word is stored as one tick for every document, showing whether the word is there. A rare word is stored as a short list instead.',
      },
      {
        title: 'The judge decides',
        text: 'I tried tuning my search program with a practice run. Twice, that made it faster on my laptop. On the judges’ server it took 0.325 seconds instead of 0.303, so I took it out.',
      },
    ],
    results: [
      { value: '26\u00a0ms', text: 'Best run on the judges’ server, reading the log. Python took 32 seconds.' },
      { value: '0.30\u00a0s', text: 'Searching the text. Python took 56 seconds.' },
      { value: '42\u00a0ms', text: 'Matching the rows of a messy spreadsheet. Python took 14 seconds.' },
      { value: '0.21\u00a0s', text: 'Finding 2,000 shortest routes on a map. Python took 73 seconds.' },
    ],
    learned: 'Measure on the machine that will judge you, not only on your own.',
    links: [],
  },
  {
    id: 'lockedin',
    slug: 'lockedin',
    name: 'LockedIN',
    line: 'An Android app that draws your deadline countdown as your phone’s wallpaper.',
    note: 'A sample goal.',
    cover: pic('lockedAurora', 'Wallpaper with blue and purple waves and the words “115 days left, Final exams”'),
    beside: [
      pic('lockedPaper', 'The same countdown in black and red on cream'),
      pic('lockedDots', 'The same countdown as a grid of filled and empty dots'),
    ],
    facts: [
      { label: 'Role', value: 'Sole developer' },
      { label: 'Team', value: 'Solo' },
      { label: 'When', value: 'September to October 2026, in development' },
      { label: 'Built with', value: 'Kotlin, Jetpack Compose, WorkManager, AlarmManager, DataStore' },
    ],
    problem: 'LockedIN puts the days left to your deadline on your phone’s wallpaper, so you see them every time you look. It also tracks daily, weekly and monthly goals. The pictures show sample goals, drawn by the app’s code.',
    steps: [
      {
        title: 'A still picture',
        text: 'The app draws one image and sets it as the wallpaper. Nothing moves in the background.',
      },
      {
        title: 'Redrawn once a day',
        text: 'It asks Android to wake it at an exact time when that is allowed. A daily background job stands by in case it is not.',
      },
      {
        title: 'Thirty themes in code',
        text: 'Each of the thirty themes is drawn by the app’s code rather than stored as a picture. Many have their own layout.',
        demo: 'themes',
      },
      {
        title: 'Backups that stay good',
        text: 'If the app finds damaged data, it skips that day’s backup, so the earlier good copies survive.',
      },
    ],
    results: [],
    links: [],
  },
  {
    id: 'pact',
    slug: 'pact',
    name: 'PACT',
    line: 'Share a short video to this Android app and it files it as something to do.',
    note: 'Shown with sample data.',
    cover: pic('pactLibrary', 'Library screen with saved things sorted into coloured groups'),
    beside: [
      pic('pactNow', 'PACT’s main screen: 15 things to do, with a hackathon deadline three hours away at the top'),
      pic('pactInstall', 'Detail screen for a saved tool, with the steps to install it'),
    ],
    facts: [
      { label: 'Role', value: 'Sole developer' },
      { label: 'Team', value: 'Solo' },
      { label: 'When', value: 'September to December 2026, in development' },
      { label: 'Built with', value: 'Kotlin, Jetpack Compose, WorkManager, AlarmManager' },
    ],
    problem: 'PACT is an Android app that turns short videos you share into things to do, such as an app to install or a deadline. The screens, reminders and saving are real, but reading the video is still simulated. The pictures show sample data, drawn by the app’s own screen tests.',
    steps: [
      {
        title: 'Share and carry on',
        text: 'You share a video to PACT from another app. It answers in a small panel at the bottom, and you carry on.',
        layout: 'one scr',
        pictures: [
          pic('pactCapture', 'Small panel at the bottom of the screen saying a shared video was saved', 'The panel after a share. The ticked steps are simulated.'),
        ],
      },
      {
        title: 'The same video once',
        text: 'Links to one video come in many shapes. PACT keeps the site and the video’s id, drops the tracking codes and other extras, and saves one copy.',
        demo: 'links',
      },
      {
        title: 'Reminders Android will keep',
        text: 'Android may not allow an alarm at an exact minute. PACT then lets the reminder arrive within about 15 minutes, and sets reminders again after a restart.',
        layout: 'one scr',
        pictures: [
          pic('pactDeadline', 'Detail screen for a saved offer that ends in two days', 'A sample deadline.'),
        ],
      },
      {
        title: 'Safe with a damaged file',
        text: 'Your items are kept in a file on the phone. If the app cannot read that file, it sets it aside and does not write over it.',
      },
    ],
    results: [],
    links: [],
  },
  {
    id: 'billstudio',
    slug: 'billstudio',
    name: 'BillStudio',
    line: 'A billing app for small Indian shops: tax invoices, stock and money owed.',
    note: 'An invented shop.',
    cover: pic('billHome', 'BillStudio home screen with money to collect, a New invoice button and the week’s sales'),
    beside: [
      pic('billBills', 'List of three sales invoices, two part paid and one overdue'),
      pic('billParties', 'List of customers and suppliers with the money each one owes'),
    ],
    facts: [
      { label: 'Role', value: 'Sole developer' },
      { label: 'Team', value: 'Solo' },
      { label: 'When', value: 'November to December 2026, in development' },
      { label: 'Built with', value: 'Flutter, Dart, SQLite through PowerSync, Supabase' },
    ],
    problem: 'BillStudio makes invoices with GST, India’s sales tax, for small shops on Android and the web. It keeps their stock, money and reports on the device. The pictures show an invented shop, drawn by the app’s own tests.',
    steps: [
      {
        title: 'Money in whole paise',
        text: 'Amounts are stored as whole paise, hundredths of a rupee, never as rounded decimals. So totals add up.',
        layout: 'one scr',
        pictures: [
          pic('billInvoice', 'Invoice for four items, with the tax, the total, the money received and the balance due', 'An invoice for an invented customer.'),
        ],
      },
      {
        title: 'One bill, nine styles',
        text: 'The app can lay out the same invoice in nine styles, from a full page to a narrow till receipt. Seven of them are here.',
        demo: 'bills',
      },
      {
        title: 'Stock that is counted up',
        text: 'Stock is worked out from the opening count and every sale and purchase since. There is no separate total that can drift.',
        layout: 'one scr',
        pictures: [
          pic('billItems', 'Item list with the stock of each item; sunflower oil is marked low', 'Invented items.'),
        ],
      },
      {
        title: 'A quote customers can answer',
        text: 'You send a link, and the customer accepts or declines the price offer in a browser. A second answer is refused.',
        layout: 'one scr',
        pictures: [
          pic('billQuote', 'Quote for rice, stamped Accepted', 'Invented data: no real customer accepted this.'),
        ],
      },
      {
        title: 'Tax with an answer key',
        text: 'The rule for rounding tax is written down and checked against worked examples. An accountant has not yet approved it.',
      },
    ],
    results: [],
    links: [],
  },
  {
    id: 'securescan',
    slug: 'securescan',
    name: 'SecureScan',
    line: 'A USB stick that checks a Windows computer’s safety and scores its risk out of 100.',
    cover: pic('secureReport', 'Audit report showing a risk score of 23 out of 100 and three issues found', 'A real report, with the computer and network names covered.'),
    facts: [
      { label: 'Role', value: 'Wrote the Windows check script' },
      { label: 'Team', value: 'Team project' },
      { label: 'When', value: 'February 2026' },
      { label: 'Built with', value: 'PowerShell, WiFiDuck by Spacehuhn (MIT licence)' },
    ],
    problem: 'SecureScan is a USB stick that runs a safety check on a Windows computer and writes a report. It is for computers you own or look after.',
    steps: [
      {
        title: 'Built on WiFiDuck',
        text: 'The stick uses WiFiDuck, an open design by Spacehuhn. It acts as a keyboard and types the command that starts our check. Our part is the check, not WiFiDuck itself.',
      },
      {
        title: 'What it checks',
        text: 'I wrote the script, a list of commands, that looks at antivirus, the firewall, waiting restarts and installed programs. It compares programs with a fixed list of 16, to spot known-outdated versions.',
      },
      {
        title: 'One score, one report',
        text: 'Each finding adds points by how serious it is. The results also go online to Suraksha360, our team’s dashboard.',
        demo: 'score',
      },
      {
        title: 'Saying what it skips',
        text: 'The report ends by listing what it did not look at, such as passwords saved in the browser and browsing history.',
        pictures: [
          pic('secureNot', 'Report section listing areas that were not scanned, including passwords saved in the browser and browsing history', 'The end of a real report.'),
        ],
      },
    ],
    results: [],
    links: [
      { text: 'WiFiDuck by Spacehuhn', href: 'https://github.com/SpacehuhnTech/WiFiDuck' },
    ],
  },
  {
    id: 'nyayasetu',
    slug: 'nyayasetu',
    name: 'NyayaSetu',
    line: 'A website for reporting wrongdoing, designed so reports cannot be quietly changed or removed.',
    cover: pic('nyayaHome', 'NyayaSetu home page reading “Secure Reporting. Immutable Accountability.”'),
    facts: [
      { label: 'Role', value: 'Team project' },
      { label: 'Screens from', value: 'May 2026' },
    ],
    problem: 'NyayaSetu is a website where someone can report wrongdoing. The design uses a blockchain, a shared record kept by many computers, so that nobody can quietly change or remove a report.',
    steps: [
      {
        title: 'Locked before it leaves',
        text: 'You write a report and attach evidence. The screen says it is encrypted, scrambled so only a key can open it, before it leaves your computer, using a method called AES-256-GCM.',
        pictures: [
          pic('nyayaSubmit', 'Report form with a case title, a description box, an agency choice and a file upload', 'The report form. The sender’s address is covered.'),
        ],
      },
      {
        title: 'A public list of cases',
        text: 'A public page lists the cases and their state, such as resolved or still open.',
        pictures: [
          pic('nyayaLedger', 'Public archive page with a search box and filters showing three resolved records', 'The public list, with three records.'),
        ],
      },
    ],
    results: [],
    links: [],
  },
  {
    id: 'cottonx',
    slug: 'cottonx',
    name: 'CottonX',
    line: 'Chat in plain language with software agents that each handle a crypto task.',
    cover: pic('cotton', 'CottonX screen: a chat panel, a pixel-art office with agents and a list of system events'),
    facts: [
      { label: 'Role', value: 'Lead developer of this version' },
      { label: 'Team', value: 'Team project' },
      { label: 'When', value: '18 and 19 April 2026, Devclash Pune hackathon' },
      { label: 'Built on', value: 'Industry.ai, by Flynn Bundy' },
    ],
    problem: 'We built CottonX in two days on top of Industry.ai, a public project by Flynn Bundy that already had four agents and their pixel office. It is a demo that ran on a test network, a practice copy of a blockchain.',
    steps: [
      {
        title: 'Starting from Industry.ai',
        text: 'The four agents cover market analysis, trading, marketing and smart contracts (programs on a blockchain). They and their office come from Industry.ai; we changed what runs underneath.',
        pictures: [
          pic('cottonMap', 'Pixel-art office with desks, screens, a sofa and piles of banknotes', 'The office. Artwork from Industry.ai.'),
        ],
      },
      {
        title: 'Moving to the cloud',
        text: 'The server part was spread over several Amazon services. I rebuilt it as one program made to run on Google Cloud.',
      },
      {
        title: 'Passing work along',
        text: 'I added a check that reads each agent’s reply for a teammate’s name and passes the work on.',
        layout: 'one scr',
        pictures: [
          pic('cottonChat', 'Chat history with messages about putting a contract on a test network', 'An agent reports in the chat that a contract reached the HeLa test network.'),
        ],
      },
    ],
    results: [],
    links: [
      { text: 'See the code', href: 'https://github.com/Reality373/CottonX' },
      { text: 'Industry.ai', href: 'https://github.com/bundyfx/industry.ai' },
    ],
  },
  {
    id: 'dum',
    slug: 'dum',
    name: 'Dum',
    line: 'Cook Hyderabadi biryani in the browser, step by step.',
    cover: pic('dumStove', 'Dum: a drawn kitchen at night, with a clay pot steaming on the stove'),
    facts: [
      { label: 'Role', value: 'Creator' },
      { label: 'Team', value: 'Solo' },
      { label: 'When', value: 'November 2026' },
    ],
    problem: 'Dum is a browser story about Hyderabadi dum biryani. You do the cooking yourself, one step at a time.',
    steps: [
      {
        title: 'Twelve chapters of cooking',
        text: 'You cook through twelve chapters and get the recipe at the end.',
        pictures: [
          pic('dumFry', 'Drawn clay pot with chicken frying over blue flames and a timer label', 'The chicken in the pot, with the time and heat to aim for.'),
        ],
      },
      {
        title: 'Drag, tap or type',
        text: 'Every drag also works as a tap or a key press.',
        pictures: [
          pic('dumA', 'Ingredient list beside four chicken pieces with arrows and a bowl of marinade', 'Cutting the chicken for the marinade.'),
        ],
      },
      {
        title: 'Making a scene faster',
        text: 'One heavy scene needed 108\u00a0ms for each frame. I got it down to 16.6\u00a0ms, which is 60 frames a second.',
      },
    ],
    results: [],
    links: [
      { text: 'Open Dum', href: 'https://hyderabadi-biryani.vercel.app' },
    ],
  },
  {
    id: 'wifi-tester',
    slug: 'wifi-tester',
    name: 'Wi-Fi tester',
    line: 'A small touchscreen board for testing how your own Wi-Fi copes with bad traffic.',
    cover: pic('wifiCover', 'Small touchscreen with a menu of Wi-Fi tests beside a circuit board with a red light'),
    facts: [
      { label: 'Role', value: 'Team project' },
      { label: 'Software', value: 'ESP32 Marauder, by justcallmekoko' },
      { label: 'Hardware', value: 'ESP32 board and a small touchscreen' },
    ],
    problem: 'The software is not ours: it is ESP32 Marauder, an open project by justcallmekoko. Our team wired an ESP32, a small chip with Wi-Fi built in, to a touchscreen.',
    steps: [
      {
        title: 'Testing a network you own',
        text: 'The board sends fake or broken Wi-Fi traffic, to see how a network copes. Use it only on a network you own or have permission to test.',
        pictures: [
          pic('wifiBoard', 'Circuit board and touchscreen on a perforated board, with a USB cable plugged in', 'The board our team wired, running ESP32 Marauder’s menu.'),
        ],
      },
    ],
    results: [],
    links: [
      { text: 'ESP32 Marauder', href: 'https://github.com/justcallmekoko/ESP32Marauder' },
    ],
  },
];

export const ROOM: Record<WorkId, string> = {
  car: 'var(--yellow)',
  can: 'var(--violet)',
  fiber: 'var(--sky)',
  cyo: 'var(--orange)',
  niwas: 'var(--lilac)',
  suraksha360: 'var(--ink)',
  'speed-demon': 'var(--yellow)',
  lockedin: 'var(--orange)',
  pact: 'var(--sky)',
  billstudio: 'var(--yellow)',
  securescan: 'var(--lilac)',
  nyayasetu: 'var(--violet)',
  cottonx: 'var(--sky)',
  dum: 'var(--orange)',
  'wifi-tester': 'var(--ink)',
};

// Rooms that need light text.
export function isDark(id: WorkId): boolean {
  return ROOM[id] === 'var(--violet)' || ROOM[id] === 'var(--ink)';
}

export const STAGED: StagedId[] = ['car', 'can', 'fiber', 'cyo'];

export function isStaged(id: string): id is StagedId {
  return (STAGED as string[]).includes(id);
}

export function projectHref(p: Project): string {
  return `/projects/${p.slug}`;
}

export function projectFromPath(path: string): Project | undefined {
  return PROJECTS.find((p) => projectHref(p) === path);
}

export type TextureKey = 'map' | 'signal' | 'colours' | 'loss' | 'p0' | 'p1' | 'dog' | 'p3' | 'p4';

export const TEXTURES: Record<TextureKey, { src: string; aspect: number; top?: boolean }> = {
  map: { src: '/work/map.webp', aspect: 0.47 },
  signal: { src: '/work/signal.webp', aspect: 0.47 },
  colours: { src: '/work/colours.webp', aspect: 0.47, top: true },
  loss: { src: '/work/loss.webp', aspect: 0.47, top: true },
  p0: { src: '/work/print-dumStove.webp', aspect: 1 },
  p1: { src: '/work/print-canDark.webp', aspect: 1 },
  dog: { src: '/work/print-dog.webp', aspect: 1 },
  p3: { src: '/work/print-jetson.webp', aspect: 1 },
  p4: { src: '/work/print-dumLayers.webp', aspect: 1 },
};
