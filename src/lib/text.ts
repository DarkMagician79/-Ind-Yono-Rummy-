export const STATUS_LABEL = {
  unverified: 'Unverified',
  'site-confirmed': 'Website confirmed',
  'partially-verified': 'Partly verified',
  verified: 'Verified',
} as const;

export const REAL_MONEY_LABEL = {
  'reported-by-third-parties': 'Third-party listings describe real-money play',
  'varies-by-product': 'Varies: different products share this name',
  'none-on-store': 'None on the Google Play version (per its listing). Not established for APK files using this name',
  no: 'No real money (per official store listing)',
  unknown: 'Unknown',
} as const;

export const DISTRIBUTION_LABEL = {
  'apk-reported': 'Reported as APK-only (outside official app stores)',
  'apk-and-play-namesakes': 'APK version reported; separate Google Play apps use the same name',
  'official-store': 'Official app store',
  unknown: 'Unknown',
} as const;

/** Deterministic, original monogram tile colours. We do not reproduce third-party app icons. */
const TILE = ['#1e3f2a', '#0b6b4b', '#8a5a0a', '#2a5238', '#15301f', '#5b4a1c'];
export const tileColor = (id: string) => TILE[[...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % TILE.length];
export const monogram = (name: string) => {
  const parts = name.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)).toUpperCase();
};
