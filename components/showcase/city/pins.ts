import type { IconType } from 'react-icons';
import {
  FaCar,
  FaChartLine,
  FaCheckDouble,
  FaCode,
  FaCubes,
  FaLanguage,
  FaLock,
  FaNetworkWired,
  FaPaperPlane,
  FaReceipt,
  FaSearch,
  FaShieldAlt,
  FaStopwatch,
  FaTachometerAlt,
  FaUtensils,
} from 'react-icons/fa';

/** The only colour in the town: one app-style tile per project. */
const PINS: Record<string, { icon: IconType; color: string }> = {
  'can-firewall': { icon: FaShieldAlt, color: '#c2410c' },
  fiberopticcalc: { icon: FaNetworkWired, color: '#1d4ed8' },
  'abhyuday-dbw': { icon: FaCar, color: '#b91c1c' },
  'cyo-image-search': { icon: FaSearch, color: '#6d28d9' },
  'speed-demon': { icon: FaTachometerAlt, color: '#9a3412' },
  lockedin: { icon: FaStopwatch, color: '#111827' },
  billstudio: { icon: FaReceipt, color: '#047857' },
  'dum-biryani': { icon: FaUtensils, color: '#a16207' },
  pact: { icon: FaCheckDouble, color: '#be185d' },
  suraksha360: { icon: FaLock, color: '#0f766e' },
  cottonx: { icon: FaCubes, color: '#4338ca' },
  'expert-advisors': { icon: FaChartLine, color: '#15803d' },
  chainpilot: { icon: FaPaperPlane, color: '#0369a1' },
  'floating-translator': { icon: FaLanguage, color: '#7c3aed' },
};

export const pinFor = (projectId: string) => PINS[projectId] ?? { icon: FaCode, color: '#374151' };
