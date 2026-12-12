import type { FillAnswerSpec } from '../types/jarkom';

/**
 * Grade a fill-in-the-blank calculation answer with tolerance for numeric values,
 * comma/dot decimal equivalence, whitespace normalization, and explicit accepted aliases.
 */
export function gradeFillAnswer(rawInput: string, spec: FillAnswerSpec): boolean {
  const trimmed = rawInput.trim();
  if (!trimmed) return false;

  const norm = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.');

  if (spec.accepted && spec.accepted.some((a) => norm(a) === norm(trimmed))) {
    return true;
  }

  if (spec.kind === 'number') {
    const cleaned = trimmed.replace(/\s+/g, '').replace(/,/g, '.');
    // Support simple fraction input like "1/3" or "3/9"
    let parsed: number;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(cleaned)) {
      const [numStr, denStr] = cleaned.split('/');
      const den = Number(denStr);
      if (den === 0) return false;
      parsed = Number(numStr) / den;
    } else {
      parsed = Number(cleaned);
    }
    if (Number.isNaN(parsed)) return false;

    const target =
      typeof spec.numericValue === 'number'
        ? spec.numericValue
        : Number(spec.expected.replace(/,/g, '.'));
    const tol = spec.tolerance ?? 0.001;
    return Math.abs(parsed - target) <= tol;
  }

  if (spec.kind === 'binary') {
    const cleanIn = trimmed.replace(/[\s_-]/g, '');
    const cleanExp = spec.expected.replace(/[\s_-]/g, '');
    return cleanIn === cleanExp;
  }

  if (spec.kind === 'ip') {
    const cleanIn = trimmed.replace(/\s+/g, '').toLowerCase();
    const cleanExp = spec.expected.replace(/\s+/g, '').toLowerCase();
    return cleanIn === cleanExp;
  }

  return norm(trimmed) === norm(spec.expected);
}

export function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let val = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const n = Number(p);
    if (n < 0 || n > 255) return null;
    val = (val * 256) + n;
  }
  return val >>> 0;
}

export function intToIp(num: number): string {
  const n = num >>> 0;
  return [
    (n >>> 24) & 255,
    (n >>> 16) & 255,
    (n >>> 8) & 255,
    n & 255,
  ].join('.');
}

export function intToBinaryDotted(num: number): string {
  const n = num >>> 0;
  return [
    ((n >>> 24) & 255).toString(2).padStart(8, '0'),
    ((n >>> 16) & 255).toString(2).padStart(8, '0'),
    ((n >>> 8) & 255).toString(2).padStart(8, '0'),
    (n & 255).toString(2).padStart(8, '0'),
  ].join('.');
}

export interface CidrAnalysis {
  valid: boolean;
  error?: string;
  ip: string;
  prefix: number;
  ipBinary: string;
  maskIp: string;
  maskBinary: string;
  networkIp: string;
  broadcastIp: string;
  firstHostIp: string;
  lastHostIp: string;
  totalAddresses: number;
  usableHosts: number;
}

export function analyzeCidr(ipStr: string, prefix: number): CidrAnalysis {
  const ipNum = ipToInt(ipStr);
  if (ipNum === null || !Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    return {
      valid: false,
      error: 'Enter a valid IPv4 address (e.g. 192.168.1.10) and prefix 0–32.',
      ip: ipStr,
      prefix,
      ipBinary: '',
      maskIp: '',
      maskBinary: '',
      networkIp: '',
      broadcastIp: '',
      firstHostIp: '',
      lastHostIp: '',
      totalAddresses: 0,
      usableHosts: 0,
    };
  }

  const maskNum = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const networkNum = (ipNum & maskNum) >>> 0;
  const hostBits = 32 - prefix;
  const totalAddresses = Math.pow(2, hostBits);
  const broadcastNum = (networkNum | (~maskNum >>> 0)) >>> 0;
  const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.max(0, totalAddresses - 2);

  return {
    valid: true,
    ip: intToIp(ipNum),
    prefix,
    ipBinary: intToBinaryDotted(ipNum),
    maskIp: intToIp(maskNum),
    maskBinary: intToBinaryDotted(maskNum),
    networkIp: intToIp(networkNum),
    broadcastIp: intToIp(broadcastNum),
    firstHostIp: prefix >= 31 ? intToIp(networkNum) : intToIp(networkNum + 1),
    lastHostIp: prefix >= 31 ? intToIp(broadcastNum) : intToIp(broadcastNum - 1),
    totalAddresses,
    usableHosts,
  };
}

export interface LpmMatchResult {
  matchedRule: { cidr: string; iface: string; matchedBits: number } | null;
  evaluations: { cidr: string; iface: string; matches: boolean; prefixLen: number }[];
}

export function matchLongestPrefix(
  ipStr: string,
  rules: { cidr: string; iface: string }[],
): LpmMatchResult {
  const ipNum = ipToInt(ipStr);
  if (ipNum === null) return { matchedRule: null, evaluations: [] };

  let best: { cidr: string; iface: string; matchedBits: number } | null = null;
  const evaluations: { cidr: string; iface: string; matches: boolean; prefixLen: number }[] = [];

  for (const r of rules) {
    const [netStr, prefStr] = r.cidr.split('/');
    const netNum = ipToInt(netStr ?? '');
    const pref = Number(prefStr);
    if (netNum === null || !Number.isInteger(pref) || pref < 0 || pref > 32) continue;

    const mask = pref === 0 ? 0 : (0xffffffff << (32 - pref)) >>> 0;
    const matches = ((ipNum & mask) >>> 0) === ((netNum & mask) >>> 0);
    evaluations.push({ cidr: r.cidr, iface: r.iface, matches, prefixLen: pref });

    if (matches && (!best || pref > best.matchedBits)) {
      best = { cidr: r.cidr, iface: r.iface, matchedBits: pref };
    }
  }

  return { matchedRule: best, evaluations };
}

export interface FragmentRow {
  index: number;
  totalBytes: number;
  payloadBytes: number;
  id: number;
  mf: 0 | 1;
  offsetUnits: number;
  offsetBytes: number;
}

export function computeIpv4Fragments(
  datagramBytes: number,
  mtuBytes: number,
  headerBytes = 20,
  id = 777,
): { maxPayload: number; fragments: FragmentRow[]; error?: string } {
  if (datagramBytes <= headerBytes || mtuBytes <= headerBytes + 7) {
    return {
      maxPayload: 0,
      fragments: [],
      error: 'Datagram must exceed header (20 B) and MTU must be at least header + 8 B (28 B).',
    };
  }

  const maxPayload = Math.floor((mtuBytes - headerBytes) / 8) * 8;
  const totalPayload = datagramBytes - headerBytes;
  const fragments: FragmentRow[] = [];

  let sent = 0;
  let idx = 1;
  while (sent < totalPayload) {
    const remaining = totalPayload - sent;
    const payloadBytes = remaining > maxPayload ? maxPayload : remaining;
    const mf: 0 | 1 = sent + payloadBytes < totalPayload ? 1 : 0;
    fragments.push({
      index: idx++,
      totalBytes: payloadBytes + headerBytes,
      payloadBytes,
      id,
      mf,
      offsetUnits: sent / 8,
      offsetBytes: sent,
    });
    sent += payloadBytes;
  }

  return { maxPayload, fragments };
}

export interface CrcStep {
  step: number;
  offset: number;
  currentSlice: string;
  xorWith: string;
  remainderAfter: string;
}

export interface CrcResult {
  valid: boolean;
  error?: string;
  r: number;
  paddedData: string;
  remainder: string;
  transmitted: string;
  steps: CrcStep[];
}

export function computeCrcMod2(dataBits: string, genBits: string, appendZeros = true): CrcResult {
  const d = dataBits.replace(/\s+/g, '');
  const g = genBits.replace(/\s+/g, '');

  if (!/^[01]+$/.test(d) || !/^[01]+$/.test(g) || g.length < 2 || g[0] !== '1') {
    return {
      valid: false,
      error: 'Data and generator must be binary (0/1), and generator must be at least 2 bits starting with 1.',
      r: 0,
      paddedData: '',
      remainder: '',
      transmitted: '',
      steps: [],
    };
  }

  const r = g.length - 1;
  const dividend = (appendZeros ? d + '0'.repeat(r) : d).split('').map(Number);
  const gen = g.split('').map(Number);
  const steps: CrcStep[] = [];

  for (let i = 0; i <= dividend.length - g.length; i++) {
    const sliceBefore = dividend.slice(i, i + g.length).join('');
    const leadingOne = dividend[i] === 1;
    const xorWith = leadingOne ? g : '0'.repeat(g.length);

    if (leadingOne) {
      for (let j = 0; j < g.length; j++) {
        dividend[i + j] = dividend[i + j] ^ gen[j];
      }
    }

    const sliceAfter = dividend.slice(i, i + g.length).join('');
    steps.push({
      step: i + 1,
      offset: i,
      currentSlice: sliceBefore,
      xorWith,
      remainderAfter: sliceAfter,
    });
  }

  const remainder = dividend.slice(dividend.length - r).join('');
  return {
    valid: true,
    r,
    paddedData: appendZeros ? d + '0'.repeat(r) : d,
    remainder,
    transmitted: appendZeros ? d + remainder : d,
    steps,
  };
}

export function computeAlohaEfficiency(n: number, p: number, slotted: boolean): number {
  if (n <= 0 || p < 0 || p > 1) return 0;
  const exp = slotted ? n - 1 : 2 * (n - 1);
  return n * p * Math.pow(1 - p, exp);
}

export function computeCsmaCdEfficiency(tPropMs: number, tTransMs: number): number {
  if (tTransMs <= 0 || tPropMs < 0) return 0;
  return 1 / (1 + 5 * (tPropMs / tTransMs));
}

export function computeRfc3439BufferMb(rttMs: number, linkGbps: number, flows: number): number {
  if (rttMs < 0 || linkGbps < 0 || flows <= 0) return 0;
  // B = (RTT_s * C_bps) / sqrt(N), converted to Megabytes (1 MB = 8e6 bits)
  const rttSec = rttMs / 1000;
  const cBitsPerSec = linkGbps * 1e9;
  const bufferBits = (rttSec * cBitsPerSec) / Math.sqrt(flows);
  return bufferBits / 8e6; // MB (10^6 bytes)
}

export function computeMinFrameSizeBytes(
  distanceMeters: number,
  speedMetersPerSec: number,
  rateMbps: number,
): number {
  if (distanceMeters <= 0 || speedMetersPerSec <= 0 || rateMbps <= 0) return 0;
  const rttSec = (2 * distanceMeters) / speedMetersPerSec;
  const rateBps = rateMbps * 1e6;
  return (rttSec * rateBps) / 8;
}
