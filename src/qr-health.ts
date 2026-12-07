import { theme, type ThemeMode } from "./theme";

/**
 * The app's QR health, as a spec + computation.
 *
 * From `utils/qr-health.ts` and `qr-health-gauge.tsx` — a 0–100 score
 * for how easy a QR payload is to scan, from the QR version its byte
 * length needs at error-correction level L (fewer modules → denser-free
 * → healthier). The gauge is a 40px ring with the score in the middle.
 *
 * - Score: `100 - (version - 1) * 5.5`, clamped to 5–100.
 * - Levels: good ≥ 75 (`#3DDC84`), fair ≥ 45 (`#E8B23A`), poor
 *   otherwise (`text.error`).
 * - Ring: 40x40, stroke 4, radius 18; track `surface.overlay`;
 *   progress in the health color, round cap, rotated -90° so it
 *   starts at the top; number in `text.heading`, bold 12.
 */

/** Byte-mode data capacity per QR version at error-correction level L (1..40). */
const BYTE_CAPACITY_ECC_L = [
  17, 32, 53, 78, 106, 134, 154, 192, 230, 271, 321, 367, 425, 458, 520, 586, 644,
  718, 792, 858, 929, 1003, 1091, 1171, 1273, 1367, 1465, 1528, 1628, 1732, 1840,
  1952, 2068, 2188, 2303, 2431, 2563, 2699, 2809, 2953,
];

export type QrHealthLevel = "good" | "fair" | "poor";

/** Shared ring/legend colors keyed by health level. */
export const QR_HEALTH_COLORS: Record<QrHealthLevel, string> = {
  good: "#3DDC84",
  fair: "#E8B23A",
  poor: "#F83D5C",
};

export type QrHealth = {
  /** 0-100 — higher means easier/more reliable to scan. */
  score: number;
  color: string;
  level: QrHealthLevel;
};

/** UTF-8 byte length of a string (QR data is measured in bytes). */
function utf8Length(value: string): number {
  let length = 0;
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code < 0x80) {
      length += 1;
    } else if (code < 0x800) {
      length += 2;
    } else if (code >= 0xd800 && code <= 0xdbff) {
      length += 4;
      i += 1;
    } else {
      length += 3;
    }
  }
  return length;
}

export function qrScanHealth(payload: string): QrHealth {
  const bytes = utf8Length(payload);

  let version = BYTE_CAPACITY_ECC_L.findIndex((capacity) => bytes <= capacity) + 1;
  if (version === 0) {
    version = BYTE_CAPACITY_ECC_L.length + 1; // overflow
  }

  const score = Math.min(100, Math.max(5, Math.round(100 - (version - 1) * 5.5)));

  if (score >= 75) {
    return { score, color: QR_HEALTH_COLORS.good, level: "good" };
  }
  if (score >= 45) {
    return { score, color: QR_HEALTH_COLORS.fair, level: "fair" };
  }
  return { score, color: QR_HEALTH_COLORS.poor, level: "poor" };
}

export const QR_HEALTH_GAUGE = {
  size: 40,
  stroke: 4,
  radius: 18,
  circumference: 2 * Math.PI * 18,
} as const;

export interface QrHealthGaugeStyle {
  size: number;
  stroke: number;
  radius: number;
  circumference: number;
  trackColor: string;
  percent: { color: string; fontSize: number; fontWeight: "700" };
}

export function qrHealthGaugeStyle(mode: ThemeMode): QrHealthGaugeStyle {
  const t = theme(mode).color;
  return {
    ...QR_HEALTH_GAUGE,
    trackColor: t.surface.overlay,
    percent: { color: t.text.heading, fontSize: 12, fontWeight: "700" },
  };
}

export interface QrHealthGaugePropsBase {
  health: QrHealth;
}
