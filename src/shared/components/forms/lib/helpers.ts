type RGBColor = {
   a?: number;
   b?: number;
   g?: number;
   r?: number;
};
type HSLColor = {
   a?: number;
   h?: number;
   l?: number;
   s?: number;
};
type HSVColor = {
   a?: number;
   h?: number;
   s?: number;
   v?: number;
};
export const hexToRgba = (hex = '') => {
   hex = hex.replace(/^#/, '');
   if (hex.length === 3 || hex.length === 4) {
      hex = hex
         .split('')
         .map(char => char + char)
         .join('');
   }
   const hasAlpha = hex.length === 8;
   const r = parseInt(hex.slice(0, 2), 16);
   const g = parseInt(hex.slice(2, 4), 16);
   const b = parseInt(hex.slice(4, 6), 16);
   const a = (hasAlpha ? parseInt(hex.slice(6, 8), 16) / 255 : 1).toFixed(3);
   const rgbaFormat = { r, g, b, a };
   return rgbaFormat;
};
export const rgbaToHex = ({ r = 0, g = 0, b = 0, a = 1 }: RGBColor) => {
   const toHex = (value: number) => {
      const hex = Math.round(value).toString(16).padStart(2, '0');
      return hex;
   };
   const newAlpha = isNaN(a) ? 1 : a;
   const alpha = toHex(newAlpha * 255);
   const hexFormat = `#${toHex(r)}${toHex(g)}${toHex(b)}${alpha}`;
   return hexFormat;
};
export const hslaToHex = ({ h = 0, s = 0, l = 0, a = 1 }: HSLColor) => {
   s /= 100;
   l /= 100;
   const k = (n: number) => (n + h / 30) % 12;
   const aVal = s * Math.min(l, 1 - l);
   const f = (n: number) => {
      const color =
         l - aVal * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * color);
   };
   const toHex = (v: number) => v.toString(16).padStart(2, '0');
   const r = f(0);
   const g = f(8);
   const b = f(4);
   const alpha = Math.round(a * 255);
   const hexFormat =
      '#' + toHex(r) + toHex(g) + toHex(b) + (a < 1 ? toHex(alpha) : '');
   return hexFormat;
};
export const hsvaToHex = ({ h = 0, s = 0, v = 0, a = 1 }: HSVColor) => {
   s /= 100;
   v /= 100;
   const c = v * s;
   const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
   const m = v - c;
   let r1, g1, b1;
   if (h < 60) [r1, g1, b1] = [c, x, 0];
   else if (h < 120) [r1, g1, b1] = [x, c, 0];
   else if (h < 180) [r1, g1, b1] = [0, c, x];
   else if (h < 240) [r1, g1, b1] = [0, x, c];
   else if (h < 300) [r1, g1, b1] = [x, 0, c];
   else [r1, g1, b1] = [c, 0, x];
   const r = Math.round((r1 + m) * 255);
   const g = Math.round((g1 + m) * 255);
   const b = Math.round((b1 + m) * 255);
   const alpha = Math.round(a * 255);
   const toHex = (v: number) => v.toString(16).padStart(2, '0');
   const hexFormat =
      '#' + toHex(r) + toHex(g) + toHex(b) + (a < 1 ? toHex(alpha) : '');
   return hexFormat;
};

const compareAbsolutes = (a: string, b: string) => {
   let [aInt, aDec = '0'] = a.split('.');
   let [bInt, bDec = '0'] = b.split('.');
   aInt = aInt.replace(/^0+/, '') || '0';
   bInt = bInt.replace(/^0+/, '') || '0';
   if (aInt.length > bInt.length) return 1;
   if (aInt.length < bInt.length) return -1;
   for (let i = 0; i < aInt.length; i++) {
      if (aInt[i] > bInt[i]) return 1;
      if (aInt[i] < bInt[i]) return -1;
   }
   aDec = aDec.replace(/0+$/, '');
   bDec = bDec.replace(/0+$/, '');
   const maxLen = Math.max(aDec.length, bDec.length);
   for (let i = 0; i < maxLen; i++) {
      const dA = aDec[i] || '0';
      const dB = bDec[i] || '0';
      if (dA > dB) return 1;
      if (dA < dB) return -1;
   }
   return 0;
};
const compare = (a: string, b: string) => {
   const sA = a.toString().trim();
   const sB = b.toString().trim();
   const isNegA = sA.startsWith('-');
   const isNegB = sB.startsWith('-');
   if (isNegA && !isNegB) return -1;
   if (!isNegA && isNegB) return 1;
   const absA = isNegA ? sA.slice(1) : sA;
   const absB = isNegB ? sB.slice(1) : sB;
   let res = compareAbsolutes(absA, absB);
   if (isNegA && isNegB) {
      return res === 1 ? -1 : res === -1 ? 1 : 0;
   }
   return res;
};
const gt = (a: string, b: string) => compare(a, b) === 1;
const lt = (a: string, b: string) => compare(a, b) === -1;
// const eq = (a, b) => compare(a, b) === 0;
const normalize = (val = '', scale = 2) => {
   if (!val) return '';
   let cleaned = val.replace(/[^0-9.-]/g, '');
   if (cleaned.includes('-', 1)) {
      cleaned = cleaned[0] + cleaned.slice(1).replace(/-/g, '');
   }
   const parts = cleaned.split('.');
   if (parts.length > 2) {
      cleaned = parts[0] + '.' + parts.slice(1).join('');
   }
   if (cleaned === '-') return '-';
   if (cleaned.includes('.')) {
      const [integerPart, decimalPart] = cleaned.split('.');
      let cleanInteger = integerPart.replace(/^(-?)0+(?=\d)/, '$1');
      if (cleanInteger === '') cleanInteger = '0';
      if (cleanInteger === '-') cleanInteger = '-0';
      const cleanDecimal = decimalPart.slice(0, scale);
      return `${cleanInteger}.${cleanDecimal}`;
   } else {
      let normalized = cleaned.replace(/^(-?)0+(?=\d)/, '$1');
      return normalized;
   }
};
const checkMin = (val = '', min?: string | number) => {
   try {
      const hasMin = min !== undefined && String(min) !== '';
      const ltMin = hasMin ? lt(val, String(min)) : false;
      return ltMin;
   } catch {
      return false;
   }
};
const checkMax = (val = '', max?: string | number) => {
   try {
      const hasMax = max !== undefined && String(max) !== '';
      const gtMax = hasMax ? gt(val, String(max)) : false;
      return gtMax;
   } catch {
      return false;
   }
};
export const parseNumberInputValue = (
   val = '',
   {
      scale = 2,
      min,
      max,
   }: { max?: string | number; min?: string | number; scale?: number },
) => {
   const value = normalize(val, scale);
   const gtMax = checkMax(value, max);
   const ltMin = checkMin(value, min);
   const newValue = gtMax ? max : ltMin ? min : value;
   return newValue;
};
export const normalizeNumberInputString = (str: string) => {
   if (str === '-') return '-';
   if (str === '') return '';
   const isNegative = str.startsWith('-');
   let s = isNegative ? str.slice(1) : str;
   if (s.includes('.')) {
      s = s.replace(/0+$/, '');
      if (s.endsWith('.')) s = s.slice(0, -1);
   }
   if (/^0*\.?0*$/.test(s)) s = '0';
   return isNegative && s !== '0' ? '-' + s : s;
};
